import { Camera as CapacitorCamera, CameraResultType, CameraSource } from "@capacitor/camera";
import Compress from "client-compress"

function base64ToBlob(base64: any, mimeType: any) {
    const byteString = atob(base64.split(','));
    const arrayBuffer = new ArrayBuffer(byteString.length);
    const uint8Array = new Uint8Array(arrayBuffer);
    for (let i = 0; i < byteString.length; i++) {
        uint8Array[i] = byteString.charCodeAt(i);
    }
    return new Blob([uint8Array], { type: mimeType });
}

function blobToBase64(blob: any): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            let result = reader.result as string;
            // Remove the data URL prefix (e.g., "data:image/png;base64,")
            result = result?.split(',')[1];
            resolve(result);
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
}

export async function takeCapacitorCameraPhoto(type: "Scan" | "Upload" | null) {
    const image = await CapacitorCamera.getPhoto({
        quality: 20,
        allowEditing: false,
        resultType: CameraResultType.Base64,
        source: type === "Scan" ? CameraSource.Camera : CameraSource.Photos,
    });

    const mimeType = 'image/jpeg';
    const blob = base64ToBlob(image.base64String, mimeType);

    const options = { targetSize: 0.2, quality: 1.0 };
    const compress = new Compress(options);

    const conversions = await compress.compress([blob])
    const { photo } = conversions[0]
    return blobToBase64(photo.data)
    // return Compress.blobToBase64(photo.data)

    // return image.base64String as string;
}