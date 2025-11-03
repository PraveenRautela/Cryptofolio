import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import ModalTransactions from "./ModalTransactions"

export default function Dashboard() {
  const navigate = useNavigate()
  const login = localStorage.getItem("authToken")
  console.log("AuthToken:", login)

  const [loading, setLoading] = useState(true)
  const [allTransaction, setallTransaction] = useState([])
  const [bal, setbal] = useState()
  const [inv, setinv] = useState()
  const [opentransaction, setopentransaction] = useState(false)
  const [datatransaction, setdatatransaction] = useState({})
  const [userdata, setuserdata] = useState({})
  const [url, seturl] = useState("")

  useEffect(() => {
    const fetchuserdata = async () => {
      try {
        setLoading(true)
        const response = await fetch("http://localhost:5000/dashboard/getUserData", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ Token: login }),
        })
        console.log("Fetch response status:", response.status)
        if (!response.ok) {
          throw new Error(`Server error: ${response.status}`)
        }

        const json = await response.json()
        console.log("User data:", json)

        setuserdata(json)
        if (json.userProfile && json.userProfile[0]?.url) {
          seturl(json.userProfile[0].url)
        }
      } catch (err) {
        console.error("Error fetching user data:", err)
        alert("Failed to load user data")
      } finally {
        setLoading(false)
      }
    }

    if (login) {
      fetchuserdata()
      getallTransaction()
      getamount()
    } else {
      console.error("No auth token found")
      setLoading(false)
      navigate("/")
    }
  }, [])

  const getallTransaction = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/wallet/getwalletTransaction",
        { login },
        { headers: { "Content-type": "application/json" } },
      )
      console.log("Transactions:", res.data)
      setallTransaction(res.data.reverse())
    } catch (err) {
      console.error("Error fetching transactions:", err)
    }
  }

  const getamount = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/wallet/getwalletAmount",
        { login },
        { headers: { "Content-type": "application/json" } },
      )

      console.log("Current balance:", res.data)
      if (res.data && res.data.length > 0) {
        const amount = Math.ceil(res.data[0].Amount)
        const invested = Math.ceil(res.data[0].Invested)
        setbal(
          amount.toLocaleString("en-IN", {
            maximumFractionDigits: 2,
            style: "currency",
            currency: "INR",
          }),
        )
        setinv(
          invested.toLocaleString("en-IN", {
            maximumFractionDigits: 2,
            style: "currency",
            currency: "INR",
          }),
        )
      }
    } catch (err) {
      console.error("Error fetching wallet amount:", err)
    }
  }

  const handleupdate = () => {
    navigate("/profileUpdate")
  }

  return (
    <div className="bg-[#171b26] h-content">
      {opentransaction && <ModalTransactions fun={{ data: datatransaction, open: setopentransaction }} />}

      {!loading && userdata.Data ? (
        <div className="pt-[100px] pb-[80px] bg-[#1d2230] w-[70%] mx-auto h-[100%]">
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 w-[90%] mx-auto  m-5 bg-[#272e41] p-5 rounded-lg">
              <div
                className="w-[150px] h-[150px] bg-cover m-5 mx-auto border-2"
                style={{ backgroundImage: `url(${url})` }}
              ></div>

              <div className="text-white m-5 mx-auto">
                <div className="m-2 font-semibold grid grid-cols-1 md:grid-cols-4">
                  <div className="mr-3 font-bold">Name </div>
                  <div className="grid grid-cols-3 mx-auto">
                    {userdata.Data.first_name} {userdata.Data.last_name}
                  </div>
                </div>
                <div className="m-2 font-semibold grid grid-cols-1 md:grid-cols-4">
                  <div className="mr-3 font-bold">Mobile </div>
                  <div className="grid grid-cols-3 mx-auto">{userdata.Data.mob}</div>
                </div>
                <div className="m-2 font-semibold grid grid-cols-1 lg:grid-cols-4">
                  <div className="mr-3 font-bold">Email </div>
                  <div className="text-[12px] sm:text-[13px] md:text-[16px] grid grid-cols-3">
                    {userdata.Data.email}
                  </div>
                </div>
                <button
                  className="bg-[#209fe4] w-[100%] mx-auto p-1 mt-2 rounded-md font-semibold text-[12px] md:text-[15px] mb-4"
                  onClick={handleupdate}
                >
                  Update Profile
                </button>
              </div>
            </div>

            <div>
              <div className="w-[90%] mx-auto bg-[#272e41] p-5 rounded-lg mb-4">
                <div className="font-bold text-white text-center md:text-left text-[20px] md:text-[22px] mb-2">
                  Wallet
                </div>
                <div className="w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 pb-3">
                  <div className="font-semibold text-[#dedddd] text-center text-[20px] md:text-[22px] mb-2">
                    <div>Balance</div>
                    <div>{bal}</div>
                  </div>
                  <div className="font-semibold w-[80%] mx-auto grid grid-cols-1 text-[#dedddd] text-center text-[20px] md:text-[22px]">
                    <div>Invested</div>
                    <div>{inv}</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="w-[90%] mx-auto bg-[#272e41] p-5 rounded-lg">
                <div className="font-bold text-white text-center md:text-left text-[20px] md:text-[22px] mb-8">
                  Transactions
                </div>
                <div className="w-[80%] mx-auto max-h-[400px] overflow-y-scroll">
                  {allTransaction.map((value, key) => (
                    <div
                      key={key}
                      onClick={() => {
                        setopentransaction(true)
                        setdatatransaction(value)
                      }}
                    >
                      <div className="bg-[#171b26] rounded-lg text-white m-3 p-4 md:grid md:grid-cols-3">
                        <div className="w-[100%] md:w-[100%]">
                          <div className="font-semibold text-white text-center text-[14px] md:text-[17px] mb-2">
                            {value.CoinName}
                          </div>
                          <div className="w-[50px] h-[50px] mx-auto">
                            <img src={value.img || "/placeholder.svg"} alt="" />
                          </div>

                          {value.type === "Buy" ? (
                            <div className="text-[#26a69a] font-semibold text-center text-[14px] md:text-[17px] mb-2 mt-2">
                              {value.type}
                            </div>
                          ) : (
                            <div className="text-[#c12f3d] font-semibold text-center text-[14px] md:text-[17px] mb-2 mt-2">
                              {value.type}
                            </div>
                          )}
                        </div>
                        <div className="hidden md:grid md:grid-cols-1 lg:grid-cols-2 col-span-2">
                          <div>
                            <div className="text-center font-semibold lg:text-[20px] lg:m-2">Quantity</div>
                            <div className="text-center font-bold lg:m-2">{value.Quantity}</div>
                          </div>
                          <div>
                            <div className="text-center font-semibold lg:m-2 lg:text-[20px]">Amount</div>
                            <div className="text-center font-bold lg:m-2">₹{value.Amount}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-white text-center pt-[200px]">Loading...</div>
      )}
    </div>
  )
}
