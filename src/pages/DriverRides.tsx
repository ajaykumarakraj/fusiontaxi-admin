
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/BaseUlr";

interface Ride {
  id: number;
  uuid: string;
  from_address: string;
  to_address: string;
  departure_date: string;
  departure_time: string;
  price_per_seat: string;
  currency: string;
  available_seats: number;
  total_seats: number | null;
  booking_type: string;
  status: string;
  stops: any[];
  luggage: string;
  music_allowed: boolean;
  pets_allowed: boolean;
  smoking_allowed: boolean;
  women_only: number;
  notes: string | null;
}

export default function DriverRides() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [rides, setRides] = useState<Ride[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true);

        const response = await api.get(
          `admin/drivers/${id}/rides`
        );

        setRides(response.data.data.data || []);
        setTotal(response.data.data.total || 0);

      } catch (error) {
        console.log("Rides fetch error:", error);
        setRides([]);
      } finally {
        setLoading(false);
      }
    };

    if (id) getData();
  }, [id]);

  const formatDate = (date: string) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (time: string) => {
    if (!time) return "-";

    const [hours, minutes] = time.split(":");
    const date = new Date();
    date.setHours(Number(hours), Number(minutes));

    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const getStatusClass = (status: string) => {
    switch (status?.toLowerCase()) {
      case "published":
        return "bg-green-100 text-green-700";

      case "completed":
        return "bg-blue-100 text-blue-700";

      case "cancelled":
        return "bg-red-100 text-red-700";

      case "draft":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen  p-4 md:p-6">

      {/* Header */}
      <div className="mb-6 flex items-center justify-between bg-gray-50  rounded-xl  p-4 shadow-sm">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Driver Ride Details
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Driver ID: {id}
          </p>
        </div>

        <button
          onClick={() => navigate(-1)}
          className="rounded-lg bg-gray-800 px-4 py-2 text-sm text-white hover:bg-gray-700"
        >
          Back
        </button>
      </div>

      {/* Total Rides */}
      <div className="mb-5 rounded-xl bg-white p-4 shadow-sm">
        <p className="text-sm text-gray-500">Total Driver Rides</p>
        <h3 className="mt-1 text-2xl font-bold text-gray-900">
          {total}
        </h3>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        {loading ? (
          <div className="p-10 text-center text-gray-500">
            Loading rides...
          </div>
        ) : rides.length === 0 ? (
          <div className="p-10 text-center text-gray-500">
            No rides found.
          </div>
        ) : (
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[1100px] text-left text-[12px]">

              <thead className="bg-gray-100 text-[10px] uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4  ">Ride ID</th>
                  <th className="px-5 py-4">Pickup Location</th>
                  <th className="px-5 py-4">Drop Location</th>
                  <th className="px-5 py-4">Departure Date</th>
                  <th className="px-5 py-4">Departure Time</th>
                  <th className="px-5 py-4">Price / Seat</th>
                  <th className="px-5 py-4">Available Seats</th>
                  <th className="px-5 py-4">Booking Type</th>
                  <th className="px-5 py-4">Stops</th>
                  <th className="px-5 py-4">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {rides.map((ride) => (
                  <tr
                    key={ride.id}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="whitespace-nowrap px-5 py-4 font-semibold text-gray-900">
                      #{ride.id}
                    </td>

                    <td className="px-5 py-4 text-gray-700">
                      {ride.from_address || "-"}
                    </td>

                    <td className="px-5 py-4 text-gray-700">
                      {ride.to_address || "-"}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-700">
                      {formatDate(ride.departure_date)}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-700">
                      {formatTime(ride.departure_time)}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 font-medium text-gray-900">
                      {ride.currency} {ride.price_per_seat}
                    </td>

                    <td className="px-5 py-4 text-gray-700">
                      {ride.available_seats}
                    </td>

                    <td className="px-5 py-4 capitalize text-gray-700">
                      {ride.booking_type}
                    </td>

                    <td className="px-5 py-4 text-gray-700">
                      {ride.stops?.length || 0}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusClass(
                          ride.status
                        )}`}
                      >
                        {ride.status}
                      </span>
                    </td>
                  </tr>
                ))}

              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
