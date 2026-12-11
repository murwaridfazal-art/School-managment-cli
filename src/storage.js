import fs from 'node:fs';

const TRAINEE_DATA_FILE_PATH = './data/trainees.json';
const COURSE_DATA_FILE_PATH = './data/courses.json';

export function loadTraineeData() {
const data = fs.readFileSync(TRAINEE_DATA_FILE_PATH, 'utf-8');
  return JSON.parse(data);
}

export function saveTraineeData(traineeData) {
  const jsonData = JSON.stringify(traineeData, null, 2); // Pretty-print with 2 spaces indentation
  fs.writeFileSync(TRAINEE_DATA_FILE_PATH, jsonData);
}

export function loadCourseData() {
  const data = fs.readFileSync(COURSE_DATA_FILE_PATH, 'utf-8');
  return JSON.parse(data);
}

export function saveCourseData(courseData) {
  const jsonData = JSON.stringify(courseData, null, 2); // Pretty-print with 2 spaces indentation
  fs.writeFileSync(COURSE_DATA_FILE_PATH, jsonData);
}
