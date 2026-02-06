import Greeting from "./Greeting";
import Counter from "./counter";
import ItemList from "./ItemList";

function Dashboard({ logout }) {
  const username = "Kowsi";

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg w-[400px]">
      <Greeting name={username} />

      <div className="mt-6">
        <Counter />
      </div>

      <div className="mt-6">
        <ItemList />
      </div>

      <button
        onClick={logout}
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 mt-6 rounded-lg w-full"
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
