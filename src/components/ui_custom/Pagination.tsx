import { PaginationMetaData } from "@/features/Admin/receipts/types/receipt"
import { Button } from "../ui/button"

type Props = {
  currentPage: number
  itemsPerPage: number
  paginationMetaData: PaginationMetaData
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>
}

export const PaginationMetaDataComponent = (props: Props) => {
  return (
    <div className="flex items-center justify-between py-4 border-t">
      <div className="text-sm text-muted-foreground">
        Showing {((props.currentPage - 1) * props.itemsPerPage) + 1} to {Math.min(props.currentPage * props.itemsPerPage, props.paginationMetaData.total)} of {props.paginationMetaData.total} receipts
      </div>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => props.setCurrentPage((p) => Math.max(1, p - 1))}
          disabled={props.currentPage === 1}
        >
          Previous
        </Button>
        <div className="flex items-center gap-2">
          {/* Commented because - when more pages, all page number will get displayed -- need to fix it */}
          {/* {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => ( */}
          {/* {Array.from({ length: receiptsMetaData.totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(page)}
                  className="w-10"
                >
                  {page}
                </Button>
              ))} */}
        </div>
        <Button
          variant="outline"
          size="sm"
          // onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          // disabled={currentPage === totalPages}
          onClick={() => props.setCurrentPage((p) => Math.min(props.paginationMetaData.totalPages, p + 1))}
          disabled={props.currentPage === props.paginationMetaData.totalPages}
        >
          Next
        </Button>
      </div>
    </div>
  )
}