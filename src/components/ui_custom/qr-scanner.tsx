import { useEffect, useRef, useState } from "react"
import { X, Loader2 } from "lucide-react"
import jsQR from "jsqr";
// import { Capacitor } from "@capacitor/core";
// import { Camera } from '@capacitor/camera';

interface QRScannerProps {
  onSuccess: (data: string) => void
  onClose: () => void
}

// async function requestCameraPermission() {
//   const permission = await Camera.requestPermissions();
//   return permission.camera === 'granted';
// }

export function QRScanner({ onSuccess, onClose }: QRScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | null>(null);
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [hasPermission, setHasPermission] = useState(false)

  // IMP - strict mode causing issues - carefull for resource overuse
  // IMP - camera still active after component unmount - bug (on quickly scanning - chatgpt reported reason) - must fix
  useEffect(() => {
    const startCamera = async () => {
      // if (Capacitor.isNativePlatform()) {
      //   const granted = await requestCameraPermission();
      //   if (!granted) {
      //     setError("Camera permission denied. Please allow camera access and try again.")
      //     setIsLoading(false)
      //     return;
      //   }
      // }
      // const granted = await requestCameraPermission();
      // if (!granted) {
      //   throw new Error('Camera permission denied');
      // }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        })
        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream
          setHasPermission(true)
          setIsLoading(false)
          // startScanning()
        }
      } catch (err) {
        setError("Unable to access camera. Please check permissions and try again.")
        setIsLoading(false)
      }
    }


    const startScanning = () => {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      if (!canvas || !video) return;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      const scan = () => {
        if (video.readyState === video.HAVE_ENOUGH_DATA) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const code = jsQR(imageData.data, canvas.width, canvas.height);

          if (code) {
            // stop scanning immediately
            if (animationRef.current) {
              console.log("Found QR code", code);
              cancelAnimationFrame(animationRef.current);
              animationRef.current = null;
              onSuccess(code.data);
            }
            return; // exit now
          }
        }
        animationRef.current = requestAnimationFrame(scan);
      };
      scan();
    };

    startCamera().then(startScanning);

    return () => {
      // Stop scanning loop
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }

      // stop tracks even if videoRef is null
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    };
  }, [onSuccess]);


  // useEffect(() => {
  //   const startCamera = async () => {
  //     try {
  //       const stream = await navigator.mediaDevices.getUserMedia({
  //         video: { facingMode: "environment" },
  //       })
  //       streamRef.current = stream;

  //       if (videoRef.current) {
  //         videoRef.current.srcObject = stream
  //         setHasPermission(true)
  //         setIsLoading(false)
  //         startScanning()
  //       }
  //     } catch (err) {
  //       setError("Unable to access camera. Please check permissions and try again.")
  //       setIsLoading(false)
  //     }
  //   }

  //   startCamera()

  //   return () => {
  //     // Stop scanning loop
  //     if (animationRef.current) {
  //       cancelAnimationFrame(animationRef.current);
  //       animationRef.current = null;
  //     }

  //     if (videoRef.current?.srcObject) {
  //       const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
  //       tracks.forEach((track) => track.stop())
  //     }
  //     // stop tracks even if videoRef is null
  //     if (streamRef.current) {
  //       streamRef.current.getTracks().forEach((track) => track.stop());
  //       streamRef.current = null;
  //     }
  //   }
  // }, [])

  // const startScanning = () => {
  //   const canvas = canvasRef.current
  //   const video = videoRef.current
  //   if (!canvas || !video) return

  //   const ctx = canvas.getContext("2d", { willReadFrequently: true })
  //   if (!ctx) return

  //   const scan = () => {
  //     if (video.readyState === video.HAVE_ENOUGH_DATA) {
  //       canvas.width = video.videoWidth
  //       canvas.height = video.videoHeight
  //       ctx.drawImage(video, 0, 0, canvas.width, canvas.height)

  //       const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  //       // getContext('2d', );

  //       const code = jsQR(imageData.data, canvas.width, canvas.height);
  //       if (code) {
  //         console.log("Found QR code", code);
  //         onSuccess(code.data)
  //         return
  //       }

  //       /*
  //       // Simple brightness check to detect if QR code is present
  //       const data = imageData.data
  //       let brightness = 0
  //       for (let i = 0; i < data.length; i += 4) {
  //         brightness += (data[i] + data[i + 1] + data[i + 2]) / 3
  //       }
  //       brightness = brightness / (data.length / 4)
  //       console.log(brightness)
  //       // If we detect a QR-like pattern, simulate successful scan
  //       if (brightness < 100) {
  //       }
  //       */
  //     }
  //     requestAnimationFrame(scan)
  //   }
  //   scan()
  // }


  return (
    <div className="fixed inset-0 bg-black/90 flex flex-col items-center justify-center p-4 z-50">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Scanner Container */}
      <div className="w-full max-w-md">
        <div className="relative bg-black rounded-2xl overflow-hidden aspect-square mb-6">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-10">
              <div className="text-center">
                <Loader2 className="w-8 h-8 text-white animate-spin mx-auto mb-2" />
                <p className="text-white text-sm">Initializing camera...</p>
              </div>
            </div>
          )}

          {error && (
            <div className="absolute inset-0 flex items-center justify-center bg-red-500/20 z-10">
              <div className="text-center">
                <p className="text-white text-sm">{error}</p>
              </div>
            </div>
          )}

          <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />

          {/* Scanner Frame */}
          {hasPermission && !isLoading && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 border-2 border-green-400 rounded-lg shadow-lg shadow-green-400/50">
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-green-400" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-green-400" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-green-400" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-green-400" />
              </div>
            </div>
          )}

          <canvas ref={canvasRef} className="hidden" />
        </div>

        {/* Instructions */}
        <div className="text-center text-white">
          <p className="text-lg font-semibold mb-2">Position QR Code</p>
          <p className="text-sm text-white/70">Align the QR code within the frame to scan</p>
        </div>
      </div>
    </div>
  )
}


// OLD CODE
/*
import { useEffect, useRef, useState } from "react"
import { X, Loader2 } from "lucide-react"
import jsQR from "jsqr";

interface QRScannerProps {
  onSuccess: (data: string) => void
  onClose: () => void
}

export function QRScanner({ onSuccess, onClose }: QRScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | null>(null);
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [hasPermission, setHasPermission] = useState(false)

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        })
        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream
          setHasPermission(true)
          setIsLoading(false)
          startScanning()
        }
      } catch (err) {
        setError("Unable to access camera. Please check permissions and try again.")
        setIsLoading(false)
      }
    }

    startCamera()

    return () => {
      // Stop scanning loop
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }

      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
        tracks.forEach((track) => track.stop())
      }
      // stop tracks even if videoRef is null
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    }
  }, [])

  const startScanning = () => {
    const canvas = canvasRef.current
    const video = videoRef.current
    if (!canvas || !video) return

    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    if (!ctx) return

    const scan = () => {
      if (video.readyState === video.HAVE_ENOUGH_DATA) {
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height)

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
        // getContext('2d', );

        const code = jsQR(imageData.data, canvas.width, canvas.height);
        if (code) {
          console.log("Found QR code", code);
          onSuccess(code.data)
          return
        }

        // // Simple brightness check to detect if QR code is present
        // const data = imageData.data
        // let brightness = 0
        // for (let i = 0; i < data.length; i += 4) {
        //   brightness += (data[i] + data[i + 1] + data[i + 2]) / 3
        // }
        // brightness = brightness / (data.length / 4)
        // console.log(brightness)
        // // If we detect a QR-like pattern, simulate successful scan
        // if (brightness < 100) {
        // }
      }
      requestAnimationFrame(scan)
    }
    scan()
  }

  return (
    <div className="fixed inset-0 bg-black/90 flex flex-col items-center justify-center p-4 z-50">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="w-full max-w-md">
        <div className="relative bg-black rounded-2xl overflow-hidden aspect-square mb-6">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-10">
              <div className="text-center">
                <Loader2 className="w-8 h-8 text-white animate-spin mx-auto mb-2" />
                <p className="text-white text-sm">Initializing camera...</p>
              </div>
            </div>
          )}

          {error && (
            <div className="absolute inset-0 flex items-center justify-center bg-red-500/20 z-10">
              <div className="text-center">
                <p className="text-white text-sm">{error}</p>
              </div>
            </div>
          )}

          <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />

          {hasPermission && !isLoading && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 border-2 border-green-400 rounded-lg shadow-lg shadow-green-400/50">
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-green-400" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-green-400" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-green-400" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-green-400" />
              </div>
            </div>
          )}

          <canvas ref={canvasRef} className="hidden" />
        </div>

        <div className="text-center text-white">
          <p className="text-lg font-semibold mb-2">Position QR Code</p>
          <p className="text-sm text-white/70">Align the QR code within the frame to scan</p>
        </div>
      </div>
    </div>
  )
}
*/
