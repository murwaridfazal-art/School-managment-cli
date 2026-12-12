import { saveTraineeData, loadTraineeData,loadCourseData,saveCourseData } from './storage.js';
import chalk from 'chalk';

function addTrainee(args) {
  const [id, firstName, lastName] = args;
  const traineeData = loadTraineeData();
  const existingTrainee = traineeData.find((trainee) => trainee.id === Number(id));

if (existingTrainee) {
  console.error(`Trainee with ID ${id} already exists.`);
  return;
}

if (!Number.isInteger(Number(id))) {
  console.error('Trainee ID must be a number.');
  return;
}

if (!id || !firstName || !lastName) {
  console.error('Please provide trainee ID, first name, and last name.');
  return;
}else{
  const newTrainee = {
    id: Number(id),
    firstName,
    lastName,
  };
  traineeData.push(newTrainee);
  saveTraineeData(traineeData);
  console.log(chalk.green(`Trainee ${firstName} ${lastName} added successfully.`));
}
}
function updateTrainee(args) {
  const [id, firstName, lastName] = args;
  const traineeData = loadTraineeData();
  const traineeIndex = traineeData.findIndex(
    (trainee) => trainee.id === Number(id)
  );
  if (traineeIndex === -1) {
    console.error(chalk.red(`Trainee with ID ${id} not found.`));
    return;
  }
  traineeData[traineeIndex] = {
    id: Number(id),
    firstName,
    lastName,
  };
  saveTraineeData(traineeData);
  console.log(chalk.green(`Trainee with ID ${id} updated successfully.`));
}

function deleteTrainee(args) {
  const [id] = args;

  const traineeData = loadTraineeData();
  const courseData = loadCourseData();

  const traineeIndex = traineeData.findIndex(
    (trainee) => trainee.id === Number(id)
  );

  if (traineeIndex === -1) {
    console.error('Trainee not found.');
    return;
  }

  traineeData.splice(traineeIndex, 1);

  courseData.forEach((course) => {
    course.participants = course.participants.filter(
      (participantId) => Number(participantId) !== Number(id)
    );
  });

  saveTraineeData(traineeData);
  saveCourseData(courseData);

  console.log(`Trainee with ID ${id} deleted successfully.`);
}

function fetchTrainee(args) {
  const [id] = args;
  const traineeData = loadTraineeData();
  const trainee = traineeData.find((trainee) => trainee.id === Number(id));
  if (!trainee) {
    console.error(chalk.red(`Trainee with ID ${id} not found.`));
    return;
  }
  console.log(
    chalk.blue(`Trainee Details: ID: ${trainee.id}, First Name: ${trainee.firstName}, Last Name: ${trainee.lastName}`)
  );
}

function fetchAllTrainees() {
  const traineeData = loadTraineeData();
  if (traineeData.length === 0) {
    console.log('No trainees found.');
    return;
  }
  console.log('List of All Trainees:');
  traineeData.forEach((trainee) => {
    console.log(
      `ID: ${trainee.id}, First Name: ${trainee.firstName}, Last Name: ${trainee.lastName}`
    );
  });
}

export function handleTraineeCommand(subcommand, args) {
  switch (subcommand) {
    case 'add':
      addTrainee(args);
      break;
    case 'update':
      updateTrainee(args);
      break;
    case 'delete':
      deleteTrainee(args);
      break;
    case 'get':
      fetchTrainee(args);
      break;
    case 'list':
      fetchAllTrainees();
      break;
    default:
      console.error(`Unknown subcommand: ${subcommand}`);
  }
}
