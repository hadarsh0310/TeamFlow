import { useCallback, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { TbDots } from "react-icons/tb";
import { TaskMenu } from "./PopUp";
import { getMonthDate } from "../utils/generateDate";
import { useDispatch } from "react-redux";
import {
	setCategoryName,
	setTaskMId,
	setUpdateCategoryM,
} from "../redux/slices/stateSlice";
import CheckBoxUnselect from "../assets/checkbox_unselect.png";
import CheckBoxSelect from "../assets/checkbox_select.png";
import getHeader from "../utils/header";
import { toast } from "react-toastify";
import {
	updateBacklogTask,
	updateDoneTask,
	updateInProgressTask,
	updateTodoTask,
} from "../redux/slices/taskSlice";

const TaskBox = ({
	backlogCollapse,
	todoCollapse,
	progressCollapse,
	doneCollapse,
	task,
}) => {
	const [collapse, setCollapse] = useState(true);
	const [taskMenuP, setTaskMenuP] = useState(false);
	const dispatch = useDispatch();
	const handleClickOutside = useCallback((event) => {
		if (taskMenuP && !event?.target.closest(".popup-box")) {
			setTaskMenuP(false);
		}
	}, [taskMenuP]);
const handleChecklistToggle = async (idx) => {
	const updatedChecklist = task.checklist.map((item, index) =>
		index === idx ? { ...item, isDone: !item.isDone } : item
	);

	try {
		const response = await fetch(
			`${import.meta.env.VITE_BACKEND_URL}/api/task/${task._id}`,
			{
				method: "PUT",
				headers: getHeader(),
				body: JSON.stringify({
					title: task.title,
					priority: task.priority,
					checklist: updatedChecklist,
					assign: task.assign,
					dueDate: task.dueDate,
				}),
			}
		);

		const json = await response.json();

		if (json.message === "success") {
			if (task.category === "backlog") dispatch(updateBacklogTask(json.data));
			else if (task.category === "to-do") dispatch(updateTodoTask(json.data));
			else if (task.category === "in-progress") dispatch(updateInProgressTask(json.data));
			else dispatch(updateDoneTask(json.data));
		} else {
			toast.error(json.message || "Could not update checklist");
		}
	} catch (error) {
		console.error("Checklist update error:", error);
		toast.error("Something went wrong");
	}
};
	const handleUpdateCategory = (category) => {
		dispatch(setUpdateCategoryM(true));
		dispatch(
			setCategoryName({
				newCategory: category,
				oldCategory: task?.category,
			})
		);
		dispatch(setTaskMId(task?._id));
	};

	useEffect(() => {
		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, [handleClickOutside]);

	useEffect(() => {
		setCollapse(true);
	}, [backlogCollapse, todoCollapse, progressCollapse, doneCollapse]);
	return (
		<div className="task-box">
			<div className="priority-menu">
				<div>
					<div
						className={`circle-box ${task?.priority
							?.split(" ")[0]
							?.toLowerCase()}-box`}
					></div>
					<p>{task?.priority}</p>
					<div className="circle-name-box">
						{task?.userName?.name?.split(" ")[0]?.slice(0, 1) +
							(task?.userName?.name?.split(" ")[1] == undefined
								? ""
								: task?.userName?.name
										?.split(" ")[1]
										?.slice(0, 1)
										.toUpperCase())}
					</div>
				</div>
				<div className="relative">
					<TbDots
						fontSize={18}
						cursor={"pointer"}
						onClick={() => {
							setTaskMenuP(true);
							dispatch(setTaskMId(task?._id));
						}}
					/>
					{taskMenuP && (
						<TaskMenu
							setTaskMenuP={setTaskMenuP}
							id={task?._id}
							task={task}
						/>
					)}
				</div>
			</div>
			<h3 title={task?.title}>{task?.title}</h3>
			<div className="task-checklist">
				<p>
					Checklist (
					{
						task?.checklist.filter((list) => list.isDone == true)
							.length
					}
					/{task?.checklist.length})
				</p>
				<div onClick={() => setCollapse(!collapse)}>
					{collapse ? <IoIosArrowDown /> : <IoIosArrowUp />}
				</div>
			</div>
			<div
				className={`task-checklist-details ${
					collapse && "task-checklist-details-collapse"
				}`}
			>
				{task?.checklist.map((list, idx) => {
					return (
						<label
							key={idx + "checklist-box"}
							className="checklist-details-box"
							htmlFor="task1"
						>
							<img
    src={list.isDone ? CheckBoxSelect : CheckBoxUnselect}
    alt={list.isDone ? "Completed" : "Not completed"}
    onClick={() => handleChecklistToggle(idx)}
    style={{ cursor: "pointer" }}
/>
							<span>{list.name}</span>
						</label>
					);
				})}
			</div>
			<div className="task-btns">
				{task?.dueDate ? (
					<div
						className={`task-btn task-btn-red ${
							task?.category == "done" && "task-btn-green"
						}`}
					>
						{getMonthDate(task?.dueDate)}
					</div>
				) : (
					<div></div>
				)}
				<div>
					{task?.category != "backlog" && (
						<div
							className="task-btn"
							onClick={() => handleUpdateCategory("backlog")}
						>
							BACKLOG
						</div>
					)}
					{task?.category != "to-do" && (
						<div
							className="task-btn"
							onClick={() => handleUpdateCategory("to-do")}
						>
							TO-DO
						</div>
					)}
					{task?.category != "in-progress" && (
						<div
							className="task-btn"
							onClick={() => handleUpdateCategory("in-progress")}
						>
							PROGRESS
						</div>
					)}
					{task?.category != "done" && (
						<div
							className="task-btn"
							onClick={() => handleUpdateCategory("done")}
						>
							DONE
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

TaskBox.propTypes = {
	backlogCollapse: PropTypes.bool,
	todoCollapse: PropTypes.bool,
	progressCollapse: PropTypes.bool,
	doneCollapse: PropTypes.bool,
	task: PropTypes.shape({
		_id: PropTypes.string.isRequired,
		title: PropTypes.string,
		priority: PropTypes.string,
		assign: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
		dueDate: PropTypes.string,
		category: PropTypes.string,
		userName: PropTypes.shape({
			name: PropTypes.string,
		}),
		checklist: PropTypes.arrayOf(
			PropTypes.shape({
				name: PropTypes.string,
				isDone: PropTypes.bool,
			})
		).isRequired,
	}).isRequired,
};

export default TaskBox;
