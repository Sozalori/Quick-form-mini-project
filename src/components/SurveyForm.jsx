import TextField from "./TextField";
import RadioGroup from "./RadioGroup";

export default function SurveyForm({
  formData,
  errors,
  movieOptions,
  onChange,
  onSubmit,
  onReset,
}) {
  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="p-6">
        <TextField
          label="ชื่อ"
          name="name"
          value={formData.name}
          onChange={onChange}
          error={errors.name}
          placeholder="กรุณากรอกชื่อของคุณ"
          required
        />

        <TextField
          label="อีเมล"
          name="email"
          type="email"
          value={formData.email}
          onChange={onChange}
          error={errors.email}
          placeholder="example@email.com"
          required
        />

        <RadioGroup
          label="เลือกหนังที่คุณชอบ"
          name="movie"
          options={movieOptions}
          value={formData.movie}
          onChange={onChange}
          error={errors.movie}
          required
        />

        <TextField
          label="ความคิดเห็นเกี่ยวกับหนัง"
          name="comment"
          value={formData.comment}
          onChange={onChange}
          placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
          multiline
        />
      </div>

      <div className="flex justify-between border-t border-gray-200 p-4">
        <button
          type="button"
          onClick={onReset}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50"
        >
          รีเซ็ต
        </button>
        <button
          type="submit"
          className="rounded-lg bg-purple-600 px-4 py-2 text-sm text-white hover:bg-purple-700"
        >
          ส่งแบบสำรวจ
        </button>
      </div>
    </form>
  );
}