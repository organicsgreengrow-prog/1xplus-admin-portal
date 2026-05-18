import { NavLink } from "react-router-dom";

export default function Sidebar() {

  const menuItems = [

    {
      title: "Dashboard",
      icon: "📊",
      description: "Overview of software activity",
      path: "/",
    },

    {
      title: "Make Announcement",
      icon: "📢",
      description: "Send updates to all labs/users",
      path: "/announcements",
    },

    {
      title: "Manage Approvals",
      icon: "✅",
      description: "Approve new lab registrations",
      path: "/manage-approvals",
    },

    {
      title: "Software Updates",
      icon: "⬆️",
      description: "Push updates to software",
      path: "/software-updates",
    },

    {
      title: "Lab Management",
      icon: "🧪",
      description: "Manage pathology labs",
      path: "/labs",
    },

    {
      title: "Settings",
      icon: "⚙️",
      description: "Software settings",
      path: "/settings",
    },

  ];

  return (

    <div className="w-72 bg-white shadow-2xl border-r border-gray-200 flex flex-col h-screen">

      {/* LOGO */}

      <div className="p-6 border-b border-gray-200">

        <h1 className="text-3xl font-black text-blue-600">

          1XPLUS

        </h1>

        <p className="text-sm text-gray-500 mt-2">

          Pathology Admin Panel

        </p>

      </div>

      {/* MENU */}

      <div className="flex-1 overflow-y-auto p-4 space-y-3">

        {menuItems.map((item, index) => (

          <NavLink
            to={item.path}
            key={index}
            className={({ isActive }) =>

              `block w-full p-4 rounded-2xl transition-all duration-300

              ${
                isActive

                  ? "bg-blue-600 text-white shadow-lg"

                  : "bg-gray-50 text-gray-700 hover:bg-blue-50"
              }`

            }
          >

            <div className="flex items-center gap-4">

              <div className="text-2xl">

                {item.icon}

              </div>

              <div>

                <h2 className="font-semibold">

                  {item.title}

                </h2>

                <p className="text-xs opacity-80 mt-1">

                  {item.description}

                </p>

              </div>

            </div>

          </NavLink>

        ))}

      </div>

      {/* FOOTER */}

      <div className="p-4 border-t border-gray-200">

        <div className="bg-gray-50 rounded-2xl p-4 flex items-center gap-3">

          <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white text-lg font-bold">

            A

          </div>

          <div>

            <h3 className="font-semibold text-gray-800">

              Super Admin

            </h3>

            <p className="text-sm text-gray-500">

              1XPLUS Software

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}