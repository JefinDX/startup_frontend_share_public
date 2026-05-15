import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Camera, Upload, Scan } from "lucide-react"

export default function ScanBillUser() {
    return (
        <Card className="border-2 border-dashed border-blue-300 dark:border-blue-600 bg-blue-50/50 dark:bg-blue-900/20">
            <CardContent className="p-6 text-center">
                <div className="mb-4">
                    {/* <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Scan className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                    </div> */}
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Earn Points Now</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        Scan or upload your receipt to earn reward points
                    </p>
                </div>
                <div className="flex gap-3">
                    {/* <a href="/scan" className="flex-1"> */}
                    <Link to="/scanreceipt">
                        <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                            <Camera className="h-4 w-4 mr-2" />
                            Scan Receipt
                        </Button>
                    </Link>
                    {/* </a> */}
                    <a href="/scan" className="flex-1">
                        <Button
                            variant="outline"
                            className="w-full border-blue-300 text-blue-600 hover:bg-blue-50 bg-transparent"
                        >
                            <Upload className="h-4 w-4 mr-2" />
                            Upload
                        </Button>
                    </a>
                </div>
            </CardContent>
        </Card>
    )
}