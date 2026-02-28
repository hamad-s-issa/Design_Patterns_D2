// Context
class ToDoItem {
    constructor(task) {
        this.task = task;
        this.state = new StateInProgress(this);
    }
    setState(state) {
        this.state = state;
    }
    advance() {
        this.state.advance();
    }
    status() {
        this.state.status();
    }
}

// Abstract State
class State {
    constructor(todo) {
        this.todo = todo;
    }
    advance() { throw new Error("Must override advance"); }
    status() { throw new Error("Must override status"); }
}

// Concrete State: In Progress
class StateInProgress extends State {
    advance() {
        console.log("Task finished. Moving to Review.");
        this.todo.setState(new StateReadyForReview(this.todo));
    }
    status() {
        console.log(`[IN PROGRESS]: ${this.todo.task}`);
    }
}

// Concrete State: Ready For Review
class StateReadyForReview extends State {
    advance() {
        console.log("Review passed. Moving to Done.");
        this.todo.setState(new StateDone(this.todo));
    }
    status() {
        console.log(`[READY FOR REVIEW]: ${this.todo.task}`);
    }
}

// Concrete State: Done
class StateDone extends State {
    advance() {
        console.log("Task is already done! Cannot advance further.");
    }
    status() {
        console.log(`[DONE]: ${this.todo.task}`);
    }
}

// Usage
const task = new ToDoItem("Build homepage UI");

task.status();  // [IN PROGRESS]
task.advance(); // Task finished. Moving to Review.

task.status();  // [READY FOR REVIEW]
task.advance(); // Review passed. Moving to Done.

task.status();  // [DONE]
task.advance(); // Task is already done! Cannot advance further.