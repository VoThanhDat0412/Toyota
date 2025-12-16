import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext";

export default function MyBookings() {
  const { backendUrl, userData } = useContext(AppContext);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (!userData) return;
    const load = async () => {
      try {
        const { data } = await axios.get(`${backendUrl}/api/booking/list?userId=${userData._id}`);
        if (data.success) setBookings(data.bookings);
      } catch (err) { console.error(err); }
    };
    load();
  }, [backendUrl, userData]);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-xl font-semibold mb-4">Đơn đặt lịch của tôi</h2>
      {bookings.length === 0 ? <p>Chưa có lịch nào.</p> :
        bookings.map(b => (
          <div key={b._id} className="border p-3 rounded mb-3">
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">{b.serviceName}</div>
                <div className="text-sm">{b.date} {b.time}</div>
              </div>
              <div className="text-sm">{b.status}</div>
            </div>
            <div className="text-sm text-gray-600 mt-2">{b.customerName} - {b.phone}</div>
          </div>
        ))
      }
    </div>
  );
}
