import { createSelector } from 'reselect';

const selectTodosState = state => state.todos;

export const selectTasks = createSelector(
  [selectTodosState],
  todos => todos.tasks
);

export const selectCompletedTasks = createSelector(
  [selectTasks],
  tasks => tasks.filter(task => task.completed)
);

export const selectPendingTasks = createSelector(
  [selectTasks],
  tasks => tasks.filter(task => !task.completed)
);
