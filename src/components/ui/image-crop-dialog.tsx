"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import { LoaderCircle, RotateCcw, X } from "lucide-react";

type ImageCropDialogProps = {
  file: File | null;
  aspectRatio: number;
  onCancel: () => void;
  onConfirm: (file: File) => void;
};

const previewWidth = 640;
const maximumOutputDimension = 1200;
const maximumSourceSize = 25 * 1024 * 1024;

export function ImageCropDialog({
  file,
  aspectRatio,
  onCancel,
  onConfirm,
}: ImageCropDialogProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [imageError, setImageError] = useState<string | null>(() =>
    file && file.size > maximumSourceSize
      ? "Choose an image that is 25 MB or smaller to edit."
      : null,
  );
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!file || file.size > maximumSourceSize) {
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const source = new window.Image();
    let active = true;
    source.onload = () => {
      if (active) {
        setImage(source);
      }
    };
    source.onerror = () => {
      if (active) {
        setImageError("This image could not be opened.");
      }
    };
    source.src = objectUrl;

    return () => {
      active = false;
      URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || !image) {
      return;
    }

    canvas.width = previewWidth;
    canvas.height = Math.round(previewWidth / aspectRatio);
    context.clearRect(0, 0, canvas.width, canvas.height);

    const scale =
      Math.max(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight) *
      zoom;
    const drawnWidth = image.naturalWidth * scale;
    const drawnHeight = image.naturalHeight * scale;
    const maxOffsetX = Math.max(0, (drawnWidth - canvas.width) / 2);
    const maxOffsetY = Math.max(0, (drawnHeight - canvas.height) / 2);
    const safeOffsetX = Math.min(maxOffsetX, Math.max(-maxOffsetX, offset.x));
    const safeOffsetY = Math.min(maxOffsetY, Math.max(-maxOffsetY, offset.y));

    context.drawImage(
      image,
      (canvas.width - drawnWidth) / 2 + safeOffsetX,
      (canvas.height - drawnHeight) / 2 + safeOffsetY,
      drawnWidth,
      drawnHeight,
    );
  }, [aspectRatio, image, offset, zoom]);

  if (!file) {
    return null;
  }

  function handlePointerDown(event: PointerEvent<HTMLCanvasElement>) {
    draggingRef.current = true;
    lastPointerRef.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: PointerEvent<HTMLCanvasElement>) {
    if (!draggingRef.current) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const scale = previewWidth / bounds.width;
    const deltaX = (event.clientX - lastPointerRef.current.x) * scale;
    const deltaY = (event.clientY - lastPointerRef.current.y) * scale;
    lastPointerRef.current = { x: event.clientX, y: event.clientY };
    const canvas = canvasRef.current;
    if (!canvas || !image) {
      return;
    }
    const imageScale =
      Math.max(
        canvas.width / image.naturalWidth,
        canvas.height / image.naturalHeight,
      ) * zoom;
    const maxOffsetX = Math.max(
      0,
      (image.naturalWidth * imageScale - canvas.width) / 2,
    );
    const maxOffsetY = Math.max(
      0,
      (image.naturalHeight * imageScale - canvas.height) / 2,
    );
    setOffset((current) => ({
      x: Math.min(maxOffsetX, Math.max(-maxOffsetX, current.x + deltaX)),
      y: Math.min(maxOffsetY, Math.max(-maxOffsetY, current.y + deltaY)),
    }));
  }

  function handlePointerUp() {
    draggingRef.current = false;
  }

  function handleUseOriginal() {
    if (!file) {
      return;
    }
    onConfirm(file);
  }

  async function handleSaveCrop() {
    const canvas = canvasRef.current;
    if (!canvas || !image || !file) {
      return;
    }

    setIsSaving(true);
    try {
      const baseScale = Math.max(
        canvas.width / image.naturalWidth,
        canvas.height / image.naturalHeight,
      );
      const scale = baseScale * zoom;
      const outputWidth = Math.max(
        1,
        Math.min(
          maximumOutputDimension,
          Math.round(canvas.width / scale),
        ),
      );
      const outputHeight = Math.max(1, Math.round(outputWidth / aspectRatio));
      const output = document.createElement("canvas");
      output.width = outputWidth;
      output.height = outputHeight;
      const context = output.getContext("2d");
      if (!context) {
        throw new Error("Could not prepare the cropped image.");
      }

      context.fillStyle = "#fff";
      context.fillRect(0, 0, output.width, output.height);
      const drawnWidth = image.naturalWidth * scale;
      const drawnHeight = image.naturalHeight * scale;
      const maxOffsetX = Math.max(0, (drawnWidth - canvas.width) / 2);
      const maxOffsetY = Math.max(0, (drawnHeight - canvas.height) / 2);
      const safeOffsetX = Math.min(maxOffsetX, Math.max(-maxOffsetX, offset.x));
      const safeOffsetY = Math.min(maxOffsetY, Math.max(-maxOffsetY, offset.y));
      const sourceX =
        ((drawnWidth - canvas.width) / 2 - safeOffsetX) / scale;
      const sourceY =
        ((drawnHeight - canvas.height) / 2 - safeOffsetY) / scale;
      const sourceWidth = canvas.width / scale;
      const sourceHeight = canvas.height / scale;
      context.drawImage(
        image,
        sourceX,
        sourceY,
        sourceWidth,
        sourceHeight,
        0,
        0,
        output.width,
        output.height,
      );

      const blob = await new Promise<Blob | null>((resolve) =>
        output.toBlob(resolve, "image/jpeg", 0.82),
      );
      if (!blob) {
        throw new Error("Could not create the cropped image.");
      }

      const baseName = file.name.replace(/\.[^.]+$/, "") || "image";
      onConfirm(
        new File([blob], `${baseName}-cropped.jpg`, {
          type: "image/jpeg",
          lastModified: Date.now(),
        }),
      );
    } catch (error) {
      setImageError(
        error instanceof Error ? error.message : "Could not crop this image.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div
      aria-labelledby="image-crop-title"
      aria-modal="true"
      className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-slate-950/70 p-4 backdrop-blur-sm"
      role="dialog"
    >
      <section className="my-auto w-full max-w-xl rounded-2xl bg-white p-5 shadow-2xl sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              className="text-lg font-black text-[#08162d]"
              id="image-crop-title"
            >
              Crop and resize image
            </h2>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Drag the image to reposition it, or zoom in to crop tighter.
              Cropped images are resized to at most 1200 px to keep uploads
              quick.
            </p>
          </div>
          <button
            aria-label="Cancel image editing"
            className="grid size-9 shrink-0 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            onClick={onCancel}
            type="button"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>

        <div
          className="mt-5 overflow-hidden rounded-xl bg-slate-900"
          style={{ aspectRatio }}
        >
          {image ? (
            <canvas
              aria-label="Image crop preview. Drag to reposition."
              className="block h-full w-full touch-none cursor-move"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              ref={canvasRef}
              role="img"
            />
          ) : (
            <div className="grid h-full place-items-center text-sm font-semibold text-white">
              {imageError ?? "Preparing image…"}
            </div>
          )}
        </div>

        <label className="mt-5 block text-xs font-bold text-slate-600">
          Zoom
          <input
            className="mt-2 block w-full accent-[#e96a32]"
            max="3"
            min="1"
            onChange={(event) => setZoom(Number(event.target.value))}
            step="0.01"
            type="range"
            value={zoom}
          />
        </label>

        {imageError && (
          <p className="mt-3 text-xs font-semibold text-rose-700" role="alert">
            {imageError}
          </p>
        )}
        {file.type === "image/gif" && (
          <p className="mt-3 text-xs text-slate-500">
            Cropping a GIF creates a still image. Use the original to keep its
            animation.
          </p>
        )}

        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <button
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-bold text-slate-600 transition hover:bg-slate-50"
            onClick={handleUseOriginal}
            type="button"
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
            Use original
          </button>
          <button
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#e96a32] px-4 text-xs font-extrabold text-white transition hover:bg-[#ca5424] disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!image || isSaving}
            onClick={() => void handleSaveCrop()}
            type="button"
          >
            {isSaving && (
              <LoaderCircle
                aria-hidden="true"
                className="size-3.5 animate-spin"
              />
            )}
            Use cropped image
          </button>
        </div>
      </section>
    </div>
  );
}
