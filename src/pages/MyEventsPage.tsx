// import { useForm } from 'react-hook-form';
// import { useState } from 'react';

// type EventData = {
//   id: number;
//   title: string;
//   description: string;
//   date: string;
// };

// const MyEventsPage = () => {
//   const { register, handleSubmit, reset } = useForm<EventData>();
//   const [events, setEvents] = useState<EventData[]>([]);

//   const onSubmit = (data: Omit<EventData, 'id'>) => {
//     const newEvent = { ...data, id: Date.now() };
//     setEvents((prev) => [...prev, newEvent]);
//     reset();
//   };

//   const handleDelete = (id: number) => {
//     setEvents((prev) => prev.filter((e) => e.id !== id));
//   };

//   return (
//     <div style={{ padding: '1rem' }}>
//       <h2>My Events</h2>

//       <form onSubmit={handleSubmit(onSubmit)}>
//         <input placeholder="Title" {...register("title", { required: true })} />
//         <input placeholder="Description" {...register("description", { required: true })} />
//         <input type="date" {...register("date", { required: true })} />
//         <button type="submit">Create Event</button>
//       </form>

//       <hr />

//       <ul>
//         {events.map(event => (
//           <li key={event.id}>
//             <strong>{event.title}</strong> - {event.description} ({event.date})
//             <button onClick={() => handleDelete(event.id)}>Delete</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default MyEventsPage;

// import { useForm } from 'react-hook-form';
// import { useEffect, useState } from 'react';
// import { createEvent, deleteEvent, getEvents, updateEvent } from '../services/eventService';
// import type { Event } from '../types/Event';
// import axios from 'axios';

// const MyEventsPage = () => {
//   const { register, handleSubmit, reset } = useForm<Omit<Event, 'id'>>();
//   const [editingEvent, setEditingEvent] = useState<Event | null>(null);
//   const [events, setEvents] = useState<Event[]>([]);

// const loadEvents = async () => {
//   const { data } = await getEvents();
//   setEvents(data);
// };


//   // useEffect(() => {
//   //   loadEvents();
//   // }, []);

//   useEffect(() => {
//   const fetchMyEvents = async () => {
//     const userId = localStorage.getItem("userId");

//     if (!userId) {
//       setEvents([]);
//       return;
//     }

//     const registrations = await axios.get(`http://localhost:3000/registrations?userId=${userId}`);
//     const eventIds = registrations.data.map((reg: { eventId: unknown; }) => reg.eventId);

//     const allEvents = await axios.get("http://localhost:3000/events");
//     const myEvents = allEvents.data.filter((event: { id: unknown; }) => eventIds.includes(event.id));

//     setEvents(myEvents);
//   };

//   fetchMyEvents();
// }, []);


//   // const onSubmit = async (data: Omit<Event, 'id'>) => {
//   //   await createEvent(data);
//   //   reset();
//   //   loadEvents();
//   // };

//   const onSubmit = async (data: Omit<Event, 'id'>) => {
//     if (editingEvent) {
//       // Update
//       await updateEvent({ ...data, id: editingEvent.id });
//       setEditingEvent(null);
//     } else {
//       // Create
//       await createEvent(data);
//     }
//     reset();
//     loadEvents();
//   };
//   const handleEdit = (event: Event) => {
//     setEditingEvent(event);
//     reset(event);
//   };

//   const handleDelete = async (id: number) => {
//     await deleteEvent(id);
//     loadEvents();
//   };

//   return (
//     <div style={{ padding: '1rem' }}>
//       <h2>My Events</h2>

//       <form onSubmit={handleSubmit(onSubmit)}>
//         <input placeholder="Title" {...register("title", { required: true })} />
//         <input placeholder="Description" {...register("description", { required: true })} />
//         <input type="date" {...register("date", { required: true })} />
//         {/* <button type="submit">Create Event</button> */}
//         <button type="submit">
//           {editingEvent ? "Update Event" : "Create Event"}
//         </button>

//       </form>

//       <hr />

//       <ul>
//         {events.map((event) => (
//           <li key={event.id}>
//             <strong>{event.title}</strong> - {event.description} ({event.date})
//             <button onClick={() => handleEdit(event)}>Edit</button>
//             <button onClick={() => handleDelete(event.id)}>Delete</button>

//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default MyEventsPage;


// import { useForm } from 'react-hook-form';
// import { useEffect, useState } from 'react';
// import { createEvent, deleteEvent, getEvents, updateEvent } from '../services/eventService';
// import type { Event } from '../types/Event';

// const MyEventsPage = () => {
//   const { register, handleSubmit, reset } = useForm<Omit<Event, 'id'>>();
//   const [editingEvent, setEditingEvent] = useState<Event | null>(null);
//   const [events, setEvents] = useState<Event[]>([]);

//   const user = JSON.parse(localStorage.getItem("user") || "{}");

//   const loadEvents = async () => {
//     const { data } = await getEvents();
//     // Only show events created by this logged-in user
//     const myCreatedEvents = data.filter((event: Event) => event.createdBy === user.id);
//     setEvents(myCreatedEvents);
//   };

//   useEffect(() => {
//     loadEvents();
//   }, []);

//   const onSubmit = async (data: Omit<Event, 'id'>) => {
//     if (editingEvent) {
//       // Preserve createdBy when updating
//       await updateEvent({ ...data, id: editingEvent.id, createdBy: user.id });
//       setEditingEvent(null);
//     } else {
//       await createEvent({ ...data, createdBy: user.id });
//     }
//     reset();
//     loadEvents();
//   };

//   const handleEdit = (event: Event) => {
//     setEditingEvent(event);
//     reset(event);
//   };

//   const handleDelete = async (id: number) => {
//     await deleteEvent(id);
//     loadEvents();
//   };

//   return (
//     <div style={{ padding: '1rem' }}>
//       <h2>My Created Events</h2>

//       <form onSubmit={handleSubmit(onSubmit)}>
//         <input placeholder="Title" {...register("title", { required: true })} />
//         <input placeholder="Description" {...register("description", { required: true })} />
//         <input type="date" {...register("date", { required: true })} />
//         <button type="submit">
//           {editingEvent ? "Update Event" : "Create Event"}
//         </button>
//       </form>

//       <hr />

//       <ul>
//         {events.map((event) => (
//           <li key={event.id}>
//             <strong>{event.title}</strong> - {event.description} ({event.date})
//             <button onClick={() => handleEdit(event)}>Edit</button>
//             <button onClick={() => handleDelete(event.id)}>Delete</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default MyEventsPage;

import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import { createEvent, deleteEvent, getEvents, updateEvent } from '../services/eventService';
import type { Event } from '../types/Event';
import { useAuth } from '../context/AuthContext';

const MyEventsPage = () => {
  const { user } = useAuth();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<Omit<Event, 'id'>>();
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadEvents = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const { data } = await getEvents();
      const myCreatedEvents = data.filter(event => event.createdBy === user.id);
      setEvents(myCreatedEvents);
    } catch (err) {
      setError("Failed to load events");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, [user]);

  const onSubmit = async (data: Omit<Event, 'id'>) => {
    if (!user) return;
    setError("");
    try {
      if (editingEvent) {
        await updateEvent({ ...data, id: editingEvent.id, createdBy: user.id });
        setEditingEvent(null);
      } else {
        await createEvent({ ...data, createdBy: user.id });
      }
      reset();
      loadEvents();
    } catch (err) {
      setError("Failed to save event");
      console.error(err);
    }
  };

  const handleEdit = (event: Event) => {
    setEditingEvent(event);
    reset(event);
  };

  const handleDelete = async (id: number) => {
    setError("");
    try {
      await deleteEvent(id);
      if (editingEvent?.id === id) setEditingEvent(null);
      loadEvents();
    } catch (err) {
      setError("Failed to delete event");
      console.error(err);
    }
  };

  if (!user) {
    return <p>Please log in to manage your events.</p>;
  }

  return (
    <div style={{ padding: '1rem', maxWidth: '600px', margin: 'auto' }}>
      <h2>My Created Events</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit(onSubmit)} style={{ marginBottom: "1rem" }}>
        <input
          placeholder="Title"
          {...register("title", { required: "Title is required" })}
          disabled={isSubmitting}
          style={{ display: "block", width: "100%", marginBottom: "0.5rem" }}
        />
        {errors.title && <p style={{ color: "red" }}>{errors.title.message}</p>}

        <input
          placeholder="Description"
          {...register("description", { required: "Description is required" })}
          disabled={isSubmitting}
          style={{ display: "block", width: "100%", marginBottom: "0.5rem" }}
        />
        {errors.description && <p style={{ color: "red" }}>{errors.description.message}</p>}

        <input
          type="date"
          {...register("date", { required: "Date is required" })}
          disabled={isSubmitting}
          style={{ display: "block", marginBottom: "0.5rem" }}
        />
        {errors.date && <p style={{ color: "red" }}>{errors.date.message}</p>}

        <button type="submit" disabled={isSubmitting} style={{ padding: "0.5rem 1rem" }}>
          {editingEvent ? "Update Event" : "Create Event"}
        </button>
      </form>

      {loading ? (
        <p>Loading your events...</p>
      ) : (
        <ul>
          {events.length === 0 && <li>No events found.</li>}
          {events.map(event => (
            <li key={event.id} style={{ marginBottom: "1rem" }}>
              <strong>{event.title}</strong> - {event.description} ({event.date})
              <div>
                <button onClick={() => handleEdit(event)} disabled={isSubmitting} style={{ marginRight: 8 }}>
                  Edit
                </button>
                <button onClick={() => handleDelete(event.id)} disabled={isSubmitting}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyEventsPage;

