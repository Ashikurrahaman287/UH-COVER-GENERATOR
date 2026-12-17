import { toCanvas } from "html-to-image";
import { jsPDF } from "jspdf";
import { A4_PNG_HEIGHT, A4_PNG_WIDTH } from "./export-config";

export class CoverExportError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CoverExportError";
  }
}

export function getA4CoverElement(previewRoot: HTMLElement): HTMLElement {
  const page = previewRoot.querySelector<HTMLElement>("[data-a4-cover='true']");
  if (!page) {
    throw new CoverExportError("The A4 cover page is unavailable. Switch to a valid template and try again.");
  }
  return page;
}

async function prepareExportAssets(page: HTMLElement) {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const images = Array.from(page.querySelectorAll<HTMLImageElement>("img"));
  await Promise.all(images.map(async (image) => {
    if (!image.complete) {
      await new Promise<void>((resolve, reject) => {
        image.addEventListener("load", () => resolve(), { once: true });
        image.addEventListener("error", () => reject(new Error("image load failed")), { once: true });
      });
    }
    if (!image.complete || image.naturalWidth === 0) {
      throw new CoverExportError("A required cover image could not be loaded. Restore the image or remove its optional use, then try again.");
    }
  }));
}

export async function renderA4Canvas(previewRoot: HTMLElement) {
  const page = getA4CoverElement(previewRoot);
  await prepareExportAssets(page);

  try {
    return await toCanvas(page, {
      backgroundColor: "#ffffff",
      canvasWidth: A4_PNG_WIDTH,
      canvasHeight: A4_PNG_HEIGHT,
      pixelRatio: 1,
      skipAutoScale: true,
    });
  } catch {
    throw new CoverExportError("The cover could not be rendered. Check image access and browser compatibility, then try again.");
  }
}

function triggerDownload(url: string, filename: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export async function downloadCoverPng(previewRoot: HTMLElement, filename: string) {
  const canvas = await renderA4Canvas(previewRoot);
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((result) => result ? resolve(result) : reject(new Error("PNG encoding failed")), "image/png");
  });
  const url = URL.createObjectURL(blob);
  triggerDownload(url, filename);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function downloadCoverPdf(previewRoot: HTMLElement, filename: string) {
  const canvas = await renderA4Canvas(previewRoot);
  const png = canvas.toDataURL("image/png");
  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4", compress: true });
  pdf.addImage(png, "PNG", 0, 0, 210, 297, undefined, "FAST");
  pdf.save(filename);
}

export function printCover() {
  try {
    window.print();
  } catch {
    throw new CoverExportError("Printing could not start. Check browser print permissions and try again.");
  }
}
