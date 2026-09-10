"use client";
import { Rating } from "next-flex-rating";
import React, { useState, useEffect } from "react";

type Task = {
  id: number;
  task: string;
  subject: string;
  date: string;
  time: string;
  groupOrMe: "group" | "me" | "both";
  priority: number;
  repeat: string;
};

export default function Home() {
  const [task, setTask] = useState("");
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [groupOrMe, setGroupOrMe] = useState<"group" | "me" | "both">("group");
  const [priority, setPriority] = useState(1);
  const [repeat, setRepeat] = useState("none");
  const [editingId, setEditingId] = useState<number | null>(null);

  //storage for now then api later when deployed
  const [tasks, setTasks] = useState<Task[]>([]);
  useEffect(() => {
    const savedTask = localStorage.getItem("tasks");
    if (savedTask) {
      setTasks(JSON.parse(savedTask));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  //add task functions
  function handleSubmit() {
    if (!task.trim()) {
      alert("You forget to add a task!");
      return;
    }

    // Date is required
    if (!date) {
      alert("When bro?");
      return;
    }

    const newTask: Task = {
      id: editingId ?? Date.now(),
      task: task.trim(),
      subject: subject.trim(),
      date: date,
      time: time,
      groupOrMe: groupOrMe,
      priority: priority,
      repeat: repeat,
    };
    //update task if editing, else add new task
    if (editingId !== null) {
      setTasks((prevTasks) =>
        prevTasks.map((task) => (task.id === editingId ? newTask : task)),
      );
      setEditingId(null);
    } else {
      setTasks((prevTasks) => [...prevTasks, newTask]);
    }
    clearForm();
  }

  function clearForm() {
    setTask("");
    setSubject("");
    setDate("");
    setTime("");
    setGroupOrMe("group");
    setPriority(1);
    setRepeat("none");
  }
  //delete task function
  function deleteTask(id: number) {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  }

  function editTask(item: Task) {
      setTask(item.task);
      setSubject(item.subject);
      setDate(item.date);
      setTime(item.time);
      setGroupOrMe(item.groupOrMe);
      setPriority(item.priority);
      setRepeat(item.repeat);
      setEditingId(item.id);
    }

    

//display tasks function
    function TaskItem({ item }: { item: Task }) {
      return (
        <div className="flex items-center justify-between p-2 bg-white border rounded-3xl m-2">
          <div>
            <span className="font-bold">{item.task}</span> {item.subject} {item.date} {item.time} {item.groupOrMe}{" "}
            {item.priority} {item.repeat}
          </div>
          <div className="flex gap-2">
            <button
              className="px-2 py-1 bg-yellow-500 rounded-md hover:bg-yellow-600"
              onClick={() => editTask(item)}
            >
              Edit
            </button>
            <button
              className="px-2 py-1 bg-red-500 rounded-md hover:bg-red-600"
              onClick={() => deleteTask(item.id)}
            >
              Delete
            </button>
            
          </div>
        </div>
      );
    }
    //filter task
    const groupTasks = tasks.filter(
      (item) => item.groupOrMe === "group" || item.groupOrMe === "both",
    );

    const meTasks = tasks.filter(
      (item) => item.groupOrMe === "me" || item.groupOrMe === "both",
    );
    /*sort priority and date-time
  const sortedGroupTasks = groupTasks.sort((a, b) => {
    if (a.priority !== b.priority) {
      return b.priority - a.priority;
    }
    return new Date(a.date + ' ' + a.time).getTime() - new Date(b.date + ' ' + b.time).getTime();
  });

  const sortedMeTasks = meTasks.sort((a, b) => {
    if (a.priority !== b.priority) {
      return b.priority - a.priority;
    }
    return new Date(a.date + ' ' + a.time).getTime() - new Date(b.date + ' ' + b.time).getTime();
  });*/

    return (
      <div className="min-h-screen">
        <nav className="flex items-center justify-evenly p-4 bg-(--green) text-white">
          <div className="text-lg font-bold">Group To-Do List</div>

          <div className="container w-fit bg-green-100">
            <input
              id="task" value={task} type="text"
              onChange={(e) => setTask(e.target.value)}
              placeholder="Add new task..."
              required
            />
            <input
              id="subject" value={subject} type="text"
              onChange={(e) => setSubject(e.target.value)}
              placeholder="SASE/COP4530"
            />
            <input
              id="date" value={date} type="date"
              onChange={(e) => setDate(e.target.value)}
              required
            />
            <input
              id="time" value={time} type="time"
              onChange={(e) => setTime(e.target.value)}
            />

            <select
              name="group" id="groupOrMe" value={groupOrMe}
              className="input-container"
              onChange={(e) =>
                setGroupOrMe(e.target.value as "group" | "me" | "both")
              }
            >
              <option value="group" selected>group</option>
              <option value="me">me</option>
              <option value="both">both</option>
            </select>

            <span className="input-container">
              <p>Priority: {priority} </p>
              <Rating value={priority} onChange={setPriority} />
            </span>

            <select
              name="repeat" id="repeat" value={repeat}
              className="input-container"
              onChange={(e) => setRepeat(e.target.value)}
            >
              <option value="none" selected>no repeat</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>

            <button
              onClick={handleSubmit}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
            >
              {editingId !== null ? "Update Task" : "+ Add Task"}
            </button>
            
            {editingId !== null && (
              <button
                onClick={() => {
                  setEditingId(null);
                  clearForm();
                }}
                className="mt-2 text-sm text-red-600 underline">Cancel Edit
              </button>
            )}
          </div>
        </nav>

        <main>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
            <section className="container bg-green-200">
              <div className="">
                <h2 className="text-lg font-bold">
                  Group ({groupTasks.length})
                </h2>
                <div className="gap-2">
                  {groupTasks.length === 0 ? (
                    <p className="text-gray-600 p-3">No group tasks yet.</p>
                  ) : (
                    groupTasks.map((item) => (
                      <TaskItem key={item.id} item={item} />
                    ))
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-bold">Calendar</h3>
                  <div></div>
                </div>
              </div>
            </section>
            <section className="container bg-blue-200">
              <div className="">
                <h2>
                  Me ({meTasks.length})
                </h2>
                <div className="gap-2">
                  {meTasks.length === 0 ? (
                    <p className="text-gray-600 p-3">No personal tasks yet.</p>
                  ) : (
                    meTasks.map((item) => (
                      <TaskItem key={item.id} item={item} />
                    ))
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-bold">Calendar</h3>
                  <div></div>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    );
  }