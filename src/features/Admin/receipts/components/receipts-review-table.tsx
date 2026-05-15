import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ReceiptStatus } from "../types/receipt";
import useReceiptsFilter from "../hooks/useReceiptsFilter";
import useFetchReceipts from "../hooks/useFetchReceipts"
import ReceiptsReviewFilter from "./receipts-review-filter"
import ReceiptReviewDialog from "./receipt-review-dialog"
import { useState } from "react";
import { PaginationMetaDataComponent } from "@/components/ui_custom/Pagination";

type Props = {
  // status: Receipt["review_status"],
  receiptStatus: ReceiptStatus,
  showFilters: boolean
}

export function ReceiptsReviewTable(props: Props) {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 3

  // const { receipts, setReceipts, allPartnersNamesArray } = useFetchReceipts(approvalStatus)
  const { receipts, paginationMetaData, setReceipts, allPartnersNames } = useFetchReceipts(props.receiptStatus, currentPage, itemsPerPage)
  const { filteredReceipts } = useReceiptsFilter(receipts, props.receiptStatus)

  // const paginatedData = useMemo(() => {
  //   const startIndex = (currentPage - 1) * itemsPerPage
  //   return filteredReceipts.slice(startIndex, startIndex + itemsPerPage)
  // }, [filteredReceipts, currentPage])

  // const totalPages = Math.ceil(filteredReceipts.length / itemsPerPage)

  return (
    <div className="space-y-4">
      {/* IMP -- Filter section logic need to be implemented */}
      {/* IMP -- Multiple reviewers at same time - logic need to be implemented */}
      {props.showFilters &&
        <ReceiptsReviewFilter receipts={receipts} approvalStatus={props.receiptStatus} />}

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>User Email</TableHead>
            <TableHead>Partner Store</TableHead>
            <TableHead>Bill Amount</TableHead>
            <TableHead>Reward Points</TableHead>
            <TableHead>Submitted Date</TableHead>
            <TableHead>Receipts Count</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredReceipts.map((receipt) => (
            // {paginatedData.map((receipt) => (
            <TableRow key={receipt._id}>
              <TableCell className="font-mono">{receipt._id.slice(-5)}</TableCell>
              <TableCell>{receipt.user_email}</TableCell>
              <TableCell>{receipt.store_name}</TableCell>
              <TableCell>{receipt.bill_amount}</TableCell>
              <TableCell>{receipt.reward_points}</TableCell>
              <TableCell>{new Date(receipt.created_at).toLocaleString()}</TableCell>
              <TableCell>{receipt.receipts?.length}</TableCell>
              <TableCell>
                {/* <div className="flex justify-end gap-2"> */}
                <div>
                  <ReceiptReviewDialog
                    receipt={receipt}
                    receiptStatus={props.receiptStatus}
                    // setReceipts={setReceiptsCallback}
                    setReceipts={setReceipts}
                    allStoresName={allPartnersNames}
                  />
                  {/* <Button size="sm" onClick={() => approve(r._id)}>
                    Approve
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => reject(r._id)}>
                    Reject
                  </Button> */}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {filteredReceipts.length > 0 && (
        <PaginationMetaDataComponent
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          paginationMetaData={paginationMetaData}
          setCurrentPage={setCurrentPage} />
      )}
    </div >
  )
}
