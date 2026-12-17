export type DirectorySubmission = {
  id: string;
  student_name?: string | null;
  student_id?: string | null;
  university_name_snapshot?: string | null;
  department?: string | null;
  created_at?: string | null;
  submission_type?: string | null;
};

export type DirectoryMember = {
  submission_id: string;
  member_name?: string | null;
  member_student_id?: string | null;
};

export type DirectoryRow = {
  key: string;
  name: string;
  studentId: string;
  university: string;
  department: string;
  submissionCount: number;
  recentSubmission: string;
  nameVariants: string[];
  inconsistentNames: boolean;
  associatedIdentifiers: string[];
  inconsistentIdentifiers: boolean;
};

function text(value: unknown, fallback = "") {
  const normalized = String(value ?? "").trim();
  return normalized || fallback;
}

export function buildStudentDirectory(submissions: DirectorySubmission[], members: DirectoryMember[]): DirectoryRow[] {
  const grouped = new Map<string, {
    names: Set<string>; studentId: string; university: string; department: string;
    submissionIds: Set<string>; recent: string;
  }>();

  const addPerson = (submission: DirectorySubmission, name: unknown, id: unknown) => {
    const studentId = text(id);
    if (!studentId) return;
    const university = text(submission.university_name_snapshot, "Universal");
    const key = `${university.trim().toLowerCase()}|${studentId.trim()}`;
    const normalizedName = text(name);
    const current = grouped.get(key);
    if (!current) {
      grouped.set(key, {
        names: normalizedName ? new Set([normalizedName]) : new Set(),
        studentId,
        university,
        department: text(submission.department),
        submissionIds: new Set([submission.id]),
        recent: text(submission.created_at),
      });
      return;
    }
    if (normalizedName) current.names.add(normalizedName);
    current.submissionIds.add(submission.id);
    if (text(submission.created_at) > current.recent) current.recent = text(submission.created_at);
  };

  const membersBySubmission = new Map<string, DirectoryMember[]>();
  for (const member of members) {
    const list = membersBySubmission.get(member.submission_id) ?? [];
    list.push(member);
    membersBySubmission.set(member.submission_id, list);
  }

  for (const submission of submissions) {
    addPerson(submission, submission.student_name, submission.student_id);
    if (submission.submission_type === "group") {
      for (const member of membersBySubmission.get(submission.id) ?? []) {
        addPerson(submission, member.member_name, member.member_student_id);
      }
    }
  }

  const nameKeys = new Map<string, Set<string>>();
  for (const [key, value] of grouped.entries()) {
    for (const name of value.names) {
      const normalizedName = name.trim().toLowerCase();
      const keys = nameKeys.get(normalizedName) ?? new Set<string>();
      keys.add(key);
      nameKeys.set(normalizedName, keys);
    }
  }

  return [...grouped.entries()].map(([key, value]) => {
    const nameVariants = [...value.names].sort((a, b) => a.localeCompare(b));
    const associatedKeys = new Set<string>();
    for (const name of nameVariants) {
      for (const associatedKey of nameKeys.get(name.trim().toLowerCase()) ?? []) associatedKeys.add(associatedKey);
    }
    const associatedIdentifiers = [...associatedKeys]
      .map((associatedKey) => grouped.get(associatedKey)?.studentId)
      .filter((identifier): identifier is string => Boolean(identifier))
      .filter((identifier, index, identifiers) => identifiers.indexOf(identifier) === index)
      .sort((a, b) => a.localeCompare(b));
    return {
      key,
      name: nameVariants[0] ?? "Name unavailable",
      studentId: value.studentId,
      university: value.university,
      department: value.department,
      submissionCount: value.submissionIds.size,
      recentSubmission: value.recent,
      nameVariants,
      inconsistentNames: nameVariants.length > 1,
      associatedIdentifiers,
      inconsistentIdentifiers: associatedIdentifiers.length > 1,
    };
  }).sort((a, b) => b.recentSubmission.localeCompare(a.recentSubmission));
}
