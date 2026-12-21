export default function SurveySummary({ formData, onRestart }) {
  const summaryItems = [
    { label: "ชื่อ", value: formData.name },
    { label: "อีเมล", value: formData.email },
    { label: "หนังที่เลือก", value: formData.movie },
    { label: "ความคิดเห็น", value: formData.comment },
  ];

  return (
    <div className="p-6">
      <div className="rounded-lg border border-green-300 bg-green-50 p-4">
        <h2 className="mb-3 font-medium text-green-700">ส่งแบบสำรวจสำเร็จ!</h2>

        {summaryItems
          .filter((item) => item.value.trim())
          .map((item) => (
            <div key={item.label} className="flex gap-4 py-1 text-sm">
              <span className="w-28 text-gray-500">{item.label}:</span>
              <span>{item.value}</span>
            </div>
          ))}
      </div>

      <button
        type="button"
        onClick={onRestart}
        className="mt-4 w-full rounded-lg bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-700"
      >
        ทำแบบสำรวจใหม่
      </button>
    </div>
  );
}