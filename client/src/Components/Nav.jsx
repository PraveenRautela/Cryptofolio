// "use client"

import { Link, useNavigate } from "react-router-dom"

export default function Nav({ open }) {
  const navigate = useNavigate()
  let json

  const handleDashboard = async () => {
    try {
      console.log("[v0] Fetching dashboard for token:", localStorage.authToken)
      const response = await fetch("http://localhost:5000/dashboard/dashboard", {
        method: "POST",
        body: JSON.stringify({ Token: localStorage.authToken }),
        mode: "cors",
        headers: {
          "Content-type": "application/json",
        },
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error("[v0] Dashboard endpoint error:", errorText)
        throw new Error(`Server error: ${response.status} - ${errorText}`)
      }

      json = await response.json()
      console.log("[v0] Dashboard response received:", json)

      if (!json.id) {
        console.error("[v0] No id in dashboard response:", json)
        alert("Invalid response from server. No user ID found.")
        return
      }

      navigate("/dashboard")
    } catch (err) {
      console.error("[v0] Error in handleDashboard:", err.message)
      alert(`Failed to load dashboard: ${err.message}`)
    }
  }

  const handlelogout = () => {
    localStorage.removeItem("authToken")
    navigate("/")
    console.log("loggedout")
  }

  return (
    <div className="fixed w-screen z-30">
      <div>
        <ul className="flex justify-between bg-[#131722] h-[70px] text-white w-[100%] p-5">
          <div>
            <li className="text-[15px] sm:text-[18px] md:text-2xl font-bold  text-white  ">
              <Link to="/">CryptoFolio</Link>
            </li>
          </div>
          <div className="text-[20px] font-bold  text-white ">
            {!localStorage.getItem("authToken") ? (
              <div className=" flex">
                <li className="mx-2 text-[15px] sm:text-[18px] md:text-xl">
                  <button
                    onClick={() => {
                      open[0](true)
                    }}
                  >
                    SignIn
                  </button>
                </li>
                <li className="mx-2 text-[15px] sm:text-[18px] md:text-xl">
                  <button
                    onClick={() => {
                      open[1](true)
                    }}
                  >
                    SignUp
                  </button>
                </li>
              </div>
            ) : (
              <div className=" flex text-[15px] sm:text-[18px] md:text-xl">
                <li className="mx-2">
                  <button onClick={handleDashboard}>Dashboard</button>
                </li>
                <li className="mx-2">
                  <button onClick={handlelogout}>SignOut</button>
                </li>
              </div>
            )}
          </div>
        </ul>
      </div>
    </div>
  )
}
