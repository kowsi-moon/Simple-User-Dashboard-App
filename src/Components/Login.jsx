function Login({ login }) {
  return (
    <div className=" p-20 rounded-2xl shadow-md text-center bg-slate-600">
      <h1 className="text-xl font-bold mb-4">Welcome</h1>

      <button
        onClick={login}
        className="bg-blue-500 text-white px-6 py-2 rounded-lg"
      >
        Login
      </button>
    </div>
  );
}

export default Login;
