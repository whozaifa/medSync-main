// src/utils/vaccinationUtils.js

function calculateDueDate(vaccineTime, userDOB) {
  if (!vaccineTime || !userDOB) return null;
  let dueDate = new Date(userDOB);
  if (vaccineTime === 'At Birth') return dueDate;
  if (/\d+ Weeks/.test(vaccineTime)) {
    const weeks = parseInt(vaccineTime);
    dueDate.setDate(dueDate.getDate() + weeks * 7);
    return dueDate;
  }
  if (/\d+ Months/.test(vaccineTime)) {
    const months = parseInt(vaccineTime);
    dueDate.setMonth(dueDate.getMonth() + months);
    return dueDate;
  }
  if (/\d+-\d+ Years/.test(vaccineTime)) {
    const years = parseInt(vaccineTime.split('-')[0]);
    dueDate.setFullYear(dueDate.getFullYear() + years);
    return dueDate;
  }
  if (/\d+\+ Years/.test(vaccineTime)) {
    const years = parseInt(vaccineTime);
    dueDate.setFullYear(dueDate.getFullYear() + years);
    return dueDate;
  }
  if (/\d+ Years/.test(vaccineTime)) {
    const years = parseInt(vaccineTime);
    dueDate.setFullYear(dueDate.getFullYear() + years);
    return dueDate;
  }
  return null;
}

export { calculateDueDate };