import TaskBox from "../components/TaskBox";
import { useSelector } from "react-redux";
import PropTypes from "prop-types";

const Backlog = ({ backlogCollapse }) => {
	const backlog = useSelector((store) => store.task.backlog);
	return (
		<div className="task-container">
			{backlog?.map((task, index) => (
				<TaskBox
					key={index}
					task={task}
					backlogCollapse={backlogCollapse}
				/>
			))}
		</div>
	);
};

Backlog.propTypes = {
	backlogCollapse: PropTypes.bool,
};

export default Backlog;
