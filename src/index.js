import { parseCommand } from './command-parser.js';
import { handleCourseCommand } from './courseCommands.js';
import { handleTraineeCommand } from './traineeCommands.js';
import promptSync from 'prompt-sync';

const prompt = promptSync();

let running = true;

while (running) {
  const userInput = prompt("Enter command or type 'exit' to quit: ");
  if (!userInput) {
    console.log('Please enter a valid command.');
    continue;
  }
  if (userInput.trim().toLowerCase() === 'exit') {
    running = false;
    console.log('Exiting the application.');
    continue;
  }
  if (userInput.trim().toLowerCase() === 'help') {
    console.log(
      'Available commands:\nTrainee:\ntrainee add <id> <firstName> <lastName>'
    );
    console.log('Trainee:trainee update <id> <firstName> <lastName>');
    console.log('Trainee:trainee delete <id>');
    console.log('Trainee:trainee get <id>');
    console.log('Trainee:trainee list');

    console.log('Course:\ncourse add <id> <name> <startDate> ');
    console.log('Course:course update <id> <name> <startDate> [participants]');
    console.log('Course:course delete <id>');
    console.log('Course:course join <courseId> <traineeId>');
    console.log('Course:course leave <courseId> <traineeId>');
    console.log('Course:course get <id>');
    console.log('Course:course list');
    console.log('Type "exit" to quit the application.');
    continue;
  }

const parsedCommand = parseCommand(userInput);
console.log('Parsed Command:', parsedCommand);

if (parsedCommand.command === 'course') {
  handleCourseCommand(parsedCommand.subcommand, parsedCommand.args);
} else if (parsedCommand.command === 'trainee') {
  handleTraineeCommand(parsedCommand.subcommand, parsedCommand.args);
} else {
  console.log(`Unknown command: ${parsedCommand.command}`);
}
}