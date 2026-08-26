"use client";

import { useEffect, useState } from "react";

export default function AdminPage() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/enquiry")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setEnquiries(data.data);
        } else {
          setError(data.message);
        }
      })
      .catch(() => setError("Failed to load enquiries."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <h1 className="font-display text-3xl font-bold text-stone-900">
        Enquiry Admin
      </h1>

      <p className="mt-2 text-sm text-stone-500">
        Bonus page — view all submitted travel enquiries.
      </p>

      {loading && (
        <p className="mt-8 text-stone-600">
          Loading...
        </p>
      )}

      {error && (
        <p className="mt-8 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {!loading && !error && enquiries.length === 0 && (
        <p className="mt-8 text-stone-600">
          No enquiries yet.
        </p>
      )}

      {!loading && enquiries.length > 0 && (
        <div className="mt-8 overflow-x-auto rounded-xl border border-stone-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-100 text-xs uppercase text-stone-600">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Travel Date</th>
                <th className="px-4 py-3">People</th>
                <th className="px-4 py-3">Hotel</th>
                <th className="px-4 py-3">Submitted</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-stone-200">
              {enquiries.map((e) => (
                <tr key={e._id} className="bg-white">
                  <td className="px-4 py-3 font-medium">
                    {e.fullName}
                  </td>

                  <td className="px-4 py-3">
                    {e.email}
                  </td>

                  <td className="px-4 py-3">
                    {e.countryCode} {e.contactNumber}
                  </td>

                  <td className="px-4 py-3">
                    {e.dateOfTravel}
                  </td>

                  <td className="px-4 py-3">
                    {e.numberOfPeople}
                    {e.numberOfChildren > 0 &&
                      ` + ${e.numberOfChildren} children`}
                  </td>

                  <td className="px-4 py-3">
                    {e.hotelCategory}
                  </td>

                  <td className="px-4 py-3 text-stone-500">
                    {new Date(e.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}