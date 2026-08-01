export default function Home() {
  return (
    <div>
      <nav className="flex items-center justify-evenly p-8 bg-gray-400 text-white">
        <div className="text-lg font-bold">Group To-Do List</div>
        <div>
          <input
            type="text"
            placeholder="Add new task..."
            className="px-4 py-2 border rounded-md text-black"
          />
          <input
            type="text"
            placeholder="SASE/COP4530"
            className="px-4 py-2 border rounded-md text-black"
          />
          <input
            type="date"
            className="px-4 py-2 border rounded-md text-black"
          />
          <input
            type="time"
            className="px-4 py-2 border rounded-md text-black"
          />

          <select
            name="group"
            id="group"
            className="px-4 py-2 border rounded-md text-black"
          >
            <option value="group" selected>group</option>
            <option value="me">me</option>
            <option value="both" >both</option>
          </select>
          <select
            name="priority"
            id="priority"
            className="px-4 py-2 border rounded-md text-black"
          >
            <option value="1" selected>1</option>
            <option value="2">2</option>
            <option value="3" >3</option>
          </select>
          
          <button className="px-4 py-2 bg-blue-500 rounded-md hover:bg-blue-600">
            +
          </button>
        </div>
      </nav>
      <main>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 ">
          <section>
            <div className="border rounded-md">
              <h2 className="text-lg font-bold">Group</h2>
              <div className="p-4">
                <p className="text-gray-600 bg-amber-300 border rounded-3xl p-2 m-2">
                  task SASE date time Pat
                </p>
                <p className="text-gray-600 bg-amber-300 border rounded-3xl p-2 m-2">
                  task SASE date time Pat
                </p>
                <p className="text-gray-600 bg-amber-300 border rounded-3xl p-2 m-2">
                  task SASE date time Pat
                </p>
                <p className="text-gray-600 bg-amber-300 border rounded-3xl p-2 m-2">
                  task SASE date time Pat
                </p>
                <p className="text-gray-600 bg-amber-300 border rounded-3xl p-2 m-2">
                  task SASE date time Pat
                </p>
              </div>
            </div>
          </section>
          <section>
            <div className="border rounded-md">
              <h2 className="text-lg font-bold">Me</h2>
              <div className="p-4">
                <p className="text-gray-600 bg-amber-300 border rounded-3xl p-2 m-2">
                  task SASE date time Pat
                </p>
                <p className="text-gray-600 bg-amber-300 border rounded-3xl p-2 m-2">
                  task SASE date time Pat
                </p>
                
              </div>
            </div>
          </section>
           <section>
            <div className="border rounded-md">
              <h2 className="text-lg font-bold">Calendar</h2>
              
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
