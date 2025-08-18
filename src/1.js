<div className="lg:col-span-8 space-y-10">
            {sortedDonations.length === 0 ? (
              <div className="flex items-center gap-2 text-red-600 font-semibold justify-center mt-8">
                No donations found!
              </div>
            ) : (
              sortedDonations.map((donation) => (
                <article
                  key={donation._id}
                  className="bg-white rounded-xl overflow-hidden shadow-md"
                >
                  {donation.imageURL && (
                    <img
                      className="w-full h-80 object-cover rounded-lg"
                      alt={donation.title}
                      src={donation.imageURL || donation.image}
                    />
                  )}
                  <div className="p-6">
                    {/* Meta info */}
                    <ul className="flex flex-wrap items-center gap-5 text-xs text-gray-500 mb-2">
                      <li className="flex items-center gap-1">
                        <FaUtensils /> {donation.restaurantName || "Admin"}
                      </li>
                      <li className="flex items-center gap-1">
                        <FaMapMarkerAlt /> {donation.location || "Unknown"}
                      </li>
                      <li className="flex items-center gap-1">
                        <FaCalendarAlt />{" "}
                        {new Date(donation.createdAt).toLocaleDateString()}
                      </li>
                      <li className="flex items-center gap-1">
                        <FaComment /> {donation.comments?.length || 0} Comments
                      </li>
                    </ul>
                    <h2 className="mt-3 text-2xl font-extrabold text-gray-900">
                      {donation.title}
                    </h2>
                    <p className="mt-3 text-[15px] leading-7 text-gray-600 line-clamp-3">
                      {donation.description ||
                        `This donation includes fresh items such as ${
                          donation.foodType || "various foods"
                        }, carefully prepared for distribution. 
    A total of ${
      donation.quantity || "N/A"
    } items are available, ensuring that those in need can benefit from a nutritious selection. 
    The donation comes from the restaurant named ${
      donation.restaurantName || "Unknown"
    }, a trusted contributor in the community. 
    The restaurant can be contacted via email at ${
      donation.restaurantEmail || "N/A"
    } for any inquiries or special requests. 
    The pickup location is in ${
      donation.location || "N/A"
    }, conveniently accessible for volunteers and recipients. 
    The designated pickup window starts on ${
      donation.pickupStart || "N/A"
    } and ends on ${donation.pickupEnd || "N/A"}. 
    This donation has been ${
      donation.status || "pending"
    } and is ready for collection. 
    ${
      donation.featured
        ? "Featured on our platform, it highlights the commitment of local restaurants to reduce food waste."
        : ""
    } 
    Recipients are encouraged to coordinate with the restaurant to ensure a smooth pickup process. 
    Every item has been handled with care to maintain freshness and safety. 
    This donation helps promote sustainability, community support, and responsible food sharing.`}
                    </p>

                    <Link to={`/donation/${donation._id}`}>
                      <LoadMore />
                    </Link>
                  </div>
                </article>
              ))
            )}
          </div>