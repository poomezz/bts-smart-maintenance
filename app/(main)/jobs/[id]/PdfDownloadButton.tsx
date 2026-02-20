"use client"

import dynamic from "next/dynamic"

interface JobData {
    id: number
    jobNo: string
    location: string
    subject: string
    description: string
    reportedBy: string
    status: string
    priority: string
    createdAt: string
    updatedAt: string
    completedAt: string | null
    photoUrl: string | null
}

// ⚠️ ต้อง Wrap ทั้ง PDFDownloadLink + JobOrderPDF ไว้ใน dynamic component เดียว
// เพื่อหลีกเลี่ยงปัญหา "su is not a function" ที่เกิดจาก dynamic import named exports แยกกัน
const PdfDownloadInner = dynamic(
  () =>
    import("@react-pdf/renderer").then((pdfMod) =>
      import("@/app/components/JobOrderPDF").then((jobMod) => {
        const { PDFDownloadLink } = pdfMod
        const { JobOrderPDF } = jobMod

        function PdfDownload({ job }: { job: any }) {
          return (
            <PDFDownloadLink
              document={<JobOrderPDF job={job} />}
              fileName={`JobOrder-${job.jobNo}.pdf`}
            >
              {({ loading }) => (
                <button className="px-5 py-2.5 bg-purple-600 text-white rounded-xl hover:bg-purple-700 font-medium shadow-lg">
                  {loading ? "⏳ กำลังสร้างเอกสาร..." : "🖨️ พิมพ์ใบงาน (PDF)"}
                </button>
              )}
            </PDFDownloadLink>
          )
        }
        return PdfDownload
      })
    ),
  {
    ssr: false,
    loading: () => (
      <button className="px-5 py-2.5 bg-purple-300 text-white rounded-xl font-medium" disabled>
        ⏳ กำลังโหลด...
      </button>
    ),
  }
)

export default function PdfDownloadButton({ job }: { job: any }) {
  return <PdfDownloadInner job={job} />
}