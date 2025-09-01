import { useEffect, useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

type Event = {
  id: number;
  title: string;
  description: string;
  date: string;
};

type Registration = {
  id: number;
  userId: number;
  eventId: number;
};

const EventsPage = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [totalEvents, setTotalEvents] = useState(0);
  const [loadingEvents, setLoadingEvents] = useState(false);
  const [loadingRegs, setLoadingRegs] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const filterDate = searchParams.get("filterDate") || "all";
  const page = parseInt(searchParams.get("page") || "1");

  const limit = 5; // events per page

  const userId = user?.id;

  useEffect(() => {
    if (!userId) return; // wait for user

    setLoadingEvents(true);

    // // Build API params
    // const params: Record<string, string | number> = {
    //   _page: page,
    //   _limit: limit,
    //   _sort: "date",
    //   _order: "asc",
    // };

    // if (search) params.q = search;

    // const today = new Date().toISOString().split("T")[0];
    // if (filterDate === "today") {
    //   params.date = today;
    // } else if (filterDate === "upcoming") {
    //   params.date_gte = today;
    // } else if (filterDate === "past") {
    //   params.date_lte = today;
    // }

  //   axios.get<Event[]>("http://localhost:3000/events", { params })
  //     .then(res => {
  //       setEvents(res.data);
  //       // json-server provides x-total-count header
  //       const total = parseInt(res.headers["x-total-count"] || "0");
  //       setTotalEvents(total);
  //     })
  //     .catch(err => {
  //       console.error("Error fetching events:", err);
  //     })
  //     .finally(() => setLoadingEvents(false));
  // }, [search, filterDate, page, userId]);

  axios.get<Event[]>("http://localhost:3000/events")
    .then(res => {
      let filtered = res.data;

      // Apply search filter
      if (search) {
        filtered = filtered.filter(e =>
          e.title.toLowerCase().includes(search.toLowerCase()) ||
          e.description.toLowerCase().includes(search.toLowerCase())
        );
      }

      const today = new Date().toISOString().split("T")[0];

      // Apply date filter
      if (filterDate === "today") {
        filtered = filtered.filter(e => e.date === today);
      } else if (filterDate === "upcoming") {
        filtered = filtered.filter(e => e.date > today);
      } else if (filterDate === "past") {
        filtered = filtered.filter(e => e.date < today);
      }

      setTotalEvents(filtered.length);

      // Apply pagination
      const start = (page - 1) * limit;
      const end = start + limit;
      setEvents(filtered.slice(start, end));
    })
    .catch(err => {
      console.error("Error fetching events:", err);
    })
    .finally(() => setLoadingEvents(false));
}, [search, filterDate, page, userId]);

  useEffect(() => {
    if (!userId) return;

    setLoadingRegs(true);

    axios.get<Registration[]>(`http://localhost:3000/registrations?userId=${userId}`)
      .then(res => setRegistrations(res.data))
      .catch(err => console.error("Error fetching registrations:", err))
      .finally(() => setLoadingRegs(false));
  }, [userId]);

  const isRegistered = useMemo(() => {
    const regSet = new Set(registrations.map(r => r.eventId));
    return (eventId: number) => regSet.has(eventId);
  }, [registrations]);

  const handleRegister = async (eventId: number) => {
    if (!userId) {
      alert("Please log in to register for events.");
      return;
    }

    try {
      await axios.post("http://localhost:3000/registrations", {
        userId,
        eventId,
      });
      alert("Registered successfully!");
      setRegistrations(prev => [...prev, { id: Date.now(), userId, eventId }]);
    } catch (error) {
      console.error("Registration failed:", error);
      alert("Registration failed.");
    }
  };

  // const updateQuery = (key: string, value: string) => {
  //   const params = new URLSearchParams(searchParams);
  //   if (value) {
  //     params.set(key, value);
  //   } else {
  //     params.delete(key);
  //   }
  //   params.set("page", "1"); // reset to first page on filter change
  //   setSearchParams(params);
  // };

  const updateQuery = (key: string, value: string) => {
  const params = new URLSearchParams(searchParams);
  if (value) {
    params.set(key, value);
  } else {
    params.delete(key);
  }
  if (key !== "page") {
    params.set("page", "1"); // reset to first page when changing filters
  }
  setSearchParams(params);
};


  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Discover Events</h2>

      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => updateQuery("search", e.target.value)}
          className="border border-gray-300 rounded-md px-10 py-20 focus:outline-none focus:ring-2 focus:ring-blue-500 flex-grow min-w-[200px] max-w-md h-1000"
          disabled={loadingEvents}
        />

        <select
          value={filterDate}
          onChange={(e) => updateQuery("filterDate", e.target.value)}
          className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loadingEvents}
        >
          <option value="all">All Dates</option>
          <option value="today">Today</option>
          <option value="upcoming">Upcoming</option>
          <option value="past">Past</option>
        </select>
      </div>

      {loadingEvents ? (
        <p className="text-center text-gray-600">Loading events...</p>
      ) : events.length === 0 ? (
        <p className="text-center text-gray-600">No events found.</p>
      ) : (
        <ul className="list-none p-0 m-0 text-center">
          {events.map((event) => (
            <li key={event.id} className="p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
              <p className="mb-2">{event.description}</p>
              <p className="text-sm text-gray-500 mb-4">Date: {event.date}</p>

              <button
                onClick={() => handleRegister(event.id)}
                disabled={isRegistered(event.id) || loadingRegs}
                className={`px-5 py-2 rounded-md font-medium transition-colors duration-200 ${
                isRegistered(event.id)
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
              >
                {isRegistered(event.id) ? "Registered" : loadingRegs ? "Registering..." : "Register"}
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Pagination */}
      <div className="flex justify-center gap-4 mt-8">
        <button
          disabled={page <= 1 || loadingEvents}
          onClick={() => updateQuery("page", String(page - 1))}
          className="px-4 py-2 border rounded disabled:opacity-50 hover:bg-gray-100 transition"
        >
          Prev
        </button>
        <span className="font-semibold self-center">Page {page}</span>
        <button
          disabled={page * limit >= totalEvents || loadingEvents}
          onClick={() => updateQuery("page", String(page + 1))}
          className="px-4 py-2 border rounded disabled:opacity-50 hover:bg-gray-100 transition"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default EventsPage;
