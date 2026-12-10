const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateEmail = (email) => EMAIL_PATTERN.test(email);

export const validateSurvey = ({ name, email, movie }) => {
  const errors = {};

  if (!name.trim()) {
    errors.name = "โปรดใส่ชื่อของคุณ";
  }

  if (!email.trim()) {
    errors.email = "โปรดใส่อีเมลของคุณ";
  } else if (!validateEmail(email.trim())) {
    errors.email = "รูปแบบอีเมลไม่ถูกต้อง";
  }

  if (!movie) {
    errors.movie = "กรุณาเลือกหนังที่คุณชอบ";
  }

  return errors;
};