export const scanReceiptErrors = [
      {
        message: "Unable to read receipt",
        details:
          "The receipt image quality is too low or the text is unclear. Please try taking a clearer photo with better lighting and ensure all text is visible.",
      },
      {
        message: "Receipt format not recognized",
        details:
          "This receipt format is not supported by our system. We currently support receipts from major retailers. Please contact support if you believe this is an error.",
      },
      {
        message: "Processing timeout",
        details:
          "The receipt processing took too long and timed out. This might be due to server load. Please try again in a few moments.",
      },
      {
        message: "Invalid receipt data",
        details:
          "Some information on the receipt appears to be corrupted or incomplete. Please ensure the entire receipt is captured in the photos, including the total amount and store information.",
      },
    ]