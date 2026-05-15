import { useEffect, useState } from "react"
import { AlertCircle, ChevronDown, ChevronUp, X } from "lucide-react"
import { Card, CardContent } from "../ui/card"

interface Props {
  // type: "error" | "info"
  message: string | null
  details?: string | null
  onClose?: () => void
  showCloseBtn: boolean
  expandCollape: { display: boolean, expanded: boolean }
  autoClose: {
    value: boolean,
    duration?: number
  }
}

export function ErrorMessageCard(props: Props) {
  const { message, details, onClose, showCloseBtn, expandCollape, autoClose } = props
  const [isVisible, setIsVisible] = useState(true)
  const [expanded, setExpanded] = useState(expandCollape.expanded)

  useEffect(() => {
    if (autoClose.value) {
      const timer = setTimeout(() => {
        setIsVisible(false)
        onClose?.()
      }, autoClose.duration)

      return () => clearTimeout(timer)
    }
  }, [showCloseBtn, autoClose.duration, onClose])

  if (!isVisible) {
    return <></>
  }

  const handleClose = () => {
    onClose?.()
    setIsVisible(false)
  }

  return (
    <Card className="m-2 border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20">
      <CardContent className="p-3">
        <div className="flex items-start">
          <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5 pr-2" />
          <div className="flex-1">
            <div className=" pl-2 font-medium text-red-800 dark:text-red-200 mb-1">
              {message}
            </div>

            {expandCollape.display && <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1 text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
            >
              {expandCollape.expanded ? "Show less" : "Show more details"}
              {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>}

            {expanded && (
              <div className="mt-2 text-sm text-red-700 dark:text-red-300 bg-red-100 dark:bg-red-900/40 p-2 rounded-lg">
                {details}
              </div>
            )}
          </div>

          {showCloseBtn && (
            <button
              onClick={handleClose}
              // className="inline-flex flex-shrink-0 rounded-md hover:bg-destructive/20 focus:outline-none focus:ring-2 focus:ring-destructive focus:ring-offset-2"
              className="text-red-700 dark:text-red-400 dark:hover:text-red-300"
              aria-label="Close error message"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </CardContent>
    </Card >
  )
}
