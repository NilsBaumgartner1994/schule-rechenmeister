import {AdditionBaseTaskGenerator, AdditionTaskGeneratorSettings} from "./AdditionBaseTaskGenerator";

export class SubtractionTaskGenerator {

    static generateTask(taskGeneratorSettings: AdditionTaskGeneratorSettings){
        let baseTask = AdditionBaseTaskGenerator.generateTaskWithSolution(taskGeneratorSettings);

        let subtractHigher = !!taskGeneratorSettings.randomNumberOrder && Math.random() < 0.5;
        let taskWithSolution = subtractHigher ? {
            task: baseTask.solution + " - " + baseTask.higherNumber,
            solution: baseTask.lowerNumber
        } : {
            task: baseTask.solution + " - " + baseTask.lowerNumber,
            solution: baseTask.higherNumber
        }

        return taskWithSolution;
    }

}
