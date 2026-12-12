import { saveCourseData, loadCourseData, loadTraineeData } from './storage.js';
import chalk from 'chalk';

function addCourse(args) {
  const [id, name, startDate, participants] = args;
  const courseData = loadCourseData();
  const existingCourse = courseData.find((course) => course.id === Number(id));
  if (existingCourse) {
    console.error(`Course with ID ${id} already exists.`);
    return;
  }
  if (!Number.isInteger(Number(id))) {
  console.error('Course ID must be a number.');
  return;
}

  if (!id || !name || !startDate) {
  console.error('Please provide course ID, name, and start date.');
  return;
}
else{
  const newCourse = {
    id: Number(id),
    name,
    startDate,
    participants: participants ? participants.split(',') : [],
  };
  courseData.push(newCourse);
  saveCourseData(courseData);
  console.log(`Course ${name} added successfully.`);
}
}
function updateCourse(args) {
  const [id, name, startDate, participants] = args;
  const courseData = loadCourseData();
  const courseIndex = courseData.findIndex(
    (course) => course.id === Number(id)
  );
  if (courseIndex === -1) {
    console.error(`Course with ID ${id} not found.`);
    return;
  }
  courseData[courseIndex] = {
    id: Number(id),
    name,
    startDate,
    participants: participants ? participants.split(',') : [],
  };
  courseData[courseIndex].name = name;
  courseData[courseIndex].startDate = startDate;
  courseData[courseIndex].participants = participants
    ? participants.split(',')
    : [];
  saveCourseData(courseData);
  console.log(`Course ${name} updated successfully.`);
}

function deleteCourse(args) {
  const [id] = args;
  const courseData = loadCourseData();
  const courseIndex = courseData.findIndex(
    (course) => course.id === Number(id)
  );
  if (courseIndex === -1) {
    console.error(`Course with ID ${id} not found.`);
    return;
  }
  courseData.splice(courseIndex, 1);
  saveCourseData(courseData);
  console.log(`Course with ID ${id} deleted successfully.`);
}

function joinCourse(args) {
  const [courseId, traineeId] = args;
  const courseData = loadCourseData();
  const traineeData = loadTraineeData();

  const course = courseData.find((course) => course.id === Number(courseId));
  const trainee = traineeData.find(
    (trainee) => trainee.id === Number(traineeId)
  );

  if (!course) {
    console.error(`Course with ID ${courseId} not found.`);
    return;
  }

  if (!trainee) {
    console.error(`Trainee with ID ${traineeId} not found.`);
    return;
  }
  if (course.participants.some((id) => id === Number(traineeId))) {
    console.log(
      chalk.yellow(
        `Trainee with ID ${traineeId} is already enrolled in course ${course.name}.`
      )
    );
    return;
  }
  const traineeCourse = courseData.filter((course) =>
    course.participants.some((id) => id === Number(traineeId))
  );
  if (traineeCourse && traineeCourse.length >= 5) {
    console.error(`Trainee cannot be enrolled in more than 5 courses.`);
    return;
  }
  if (course.participants.length >= 20) {
    console.log(`Course cannot add more than 20 participants.`);
    return;
  }
  course.participants.push(Number(traineeId));
  saveCourseData(courseData);
  console.log(
    chalk.green(`Trainee joined course ${course.name} successfully.`)
  );
}

function leaveCourse(args) {
  const [courseId, traineeId] = args;
  const courseData = loadCourseData();

  const course = courseData.find((course) => course.id === Number(courseId));
  if (!course) {
    console.error(`Course with ID ${courseId} not found.`);
    return;
  }
  if (!course.participants.includes(Number(traineeId))) {
    console.error(
      `Trainee with ID ${traineeId} is not enrolled in course ${course.name}.`
    );
    return;
  }
  course.participants = course.participants.filter(
    (id) => id !== Number(traineeId)
  );
  saveCourseData(courseData);
  console.log(
    `Trainee with ID ${traineeId} left course ${course.name} successfully.`
  );
}

function getCourse(args) {
  const [id] = args;
  const courseData = loadCourseData();
  const course = courseData.find((course) => course.id === Number(id));
  if (!course) {
    console.error(`Course with ID ${id} not found.`);
    return;
  }
  console.log(
    `Course Details: ID: ${course.id}, Name: ${course.name}, Start Date: ${course.startDate}`
  );
}

function getAllCourses() {
  const courseData = loadCourseData();
  if (courseData.length === 0) {
    console.log('No courses found.');
    return;
  }
  console.log('List of All Courses:');
  courseData.forEach((course) => {
    console.log(
      `ID: ${course.id},\n Name: ${course.name}, \nStart Date: ${course.startDate}`
    );
  });
}

export function handleCourseCommand(subcommand, args) {
  switch (subcommand) {
    case 'add':
      addCourse(args);
      break;
    case 'update':
      updateCourse(args);
      break;
    case 'delete':
      deleteCourse(args);
      break;
    case 'join':
      joinCourse(args);
      break;
    case 'leave':
      leaveCourse(args);
      break;
    case 'get':
      getCourse(args);
      break;
    case 'list':
      getAllCourses();
      break;
    default:
      console.error(`Unknown course subcommand: ${subcommand}`);
  }
}
