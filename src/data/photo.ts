export type Picked = { base64: string; dataUrl: string };

/** Capture/pick a still via a hidden file input — works in any webview. */
function pickImage(capture: boolean): Promise<Picked | null> {
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    if (capture) input.setAttribute('capture', 'user');
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) {
        resolve(null);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = String(reader.result ?? '');
        const comma = dataUrl.indexOf(',');
        resolve({ base64: comma >= 0 ? dataUrl.slice(comma + 1) : dataUrl, dataUrl });
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    };
    input.click();
  });
}

export const pickFromCamera = () => pickImage(true);
export const pickFromGallery = () => pickImage(false);
