"use client";

import { useEffect, useState } from "react";

export default function ContactDetails() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchContacts() {
      try {
        const response = await fetch("/api/admin/contacts");
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || "Failed to load inquiries.");
        }
        if (active) setContacts(data.contacts);
      } catch (fetchError) {
        if (active) setError(fetchError.message || "Failed to load inquiries.");
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchContacts();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mt-20 rounded-2xl border border-gray-200 bg-white p-6 shadow-md">
      <h2 className="mb-6 text-xl font-bold text-gray-900">
        Customer Inquiries
      </h2>

      {loading && <p className="text-gray-500">Loading inquiries...</p>}
      {error && <p role="alert" className="text-red-700">{error}</p>}
      {!loading && !error && contacts.length === 0 && (
        <p className="text-gray-500">No inquiries have been submitted yet.</p>
      )}

      <div className="space-y-5">
      {contacts.map((item) => (
        <div
          key={item._id}
          className="grid grid-cols-1 gap-5 border-t border-gray-200 pt-5 md:grid-cols-2"
        >
          {Object.entries({
            fullName: item.fullName,
            email: item.email,
            phone: item.phone || "Not provided",
            vehicle: item.vehicle || "Not provided",
            serviceTopic: item.serviceTopic,
            message: item.message,
          }).map(([key, value]) => (
            <div
              key={key}
              className={
                key === "message" || key === "serviceTopic"
                  ? "md:col-span-2"
                  : ""
              }
            >
              <p className="text-sm text-gray-500 mb-1 capitalize">
                {key.replace(/([A-Z])/g, " $1")}
              </p>

              {key === "message" ? (
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <p className="text-gray-700 whitespace-pre-wrap">
                    {value}
                  </p>
                </div>
              ) : key === "serviceTopic" ? (
                <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                  {value}
                </span>
              ) : (
                <p className="font-semibold text-gray-800">
                  {value}
                </p>
              )}
            </div>
          ))}
          <p className="text-sm text-gray-400 md:col-span-2">
            Received {new Date(item.createdAt).toLocaleString()}
          </p>
        </div>
      ))}
      </div>
    </div>
  );
}