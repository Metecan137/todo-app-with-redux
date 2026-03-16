import Footer from "./Footer"
import TodoList from "./TodoList"

function Content() {
	return (
		<>
			<section className="main">
				<input className="toggle-all" type="checkbox" />
				<label htmlFor="toggle-all">
					Mark all as complete
				</label>
				<TodoList />
			</section>
			<Footer />
		</>
	)
}

export default Content