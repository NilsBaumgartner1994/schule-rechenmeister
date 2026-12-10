import {AdditionBaseTaskGenerator, AdditionTaskGeneratorSettings} from "./AdditionBaseTaskGenerator";


export class AdditionTaskGenerator {

    static generateTask(taskGeneratorSettings: AdditionTaskGeneratorSettings){
        let baseTask = AdditionBaseTaskGenerator.generateTaskWithSolution(taskGeneratorSettings);

        let swapOrder = !!taskGeneratorSettings.randomNumberOrder && Math.random() < 0.5;
        let taskWithSolution = {
            task: swapOrder
                ? baseTask.lowerNumber + " + " + baseTask.higherNumber
                : baseTask.higherNumber + " + " + baseTask.lowerNumber,
            solution: baseTask.solution
        }

        return taskWithSolution;
    }

}
