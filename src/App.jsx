import Profile from "./components/Profile/Profile.jsx";
import userData from "./components/Profile/userData.json";
import FriendList from "./components/Friends/FriendList.jsx";
import Friends from "./components/Friends/Friends.json"
import TransactionHistory from "./components/TransactionHistory/TransactionHistory.jsx";
import TransactionHistoryData from "./components/TransactionHistory/TransactionHistoryData.json";


const App = () => {
  return (
    <>
    <div>
      <Profile
        name= {userData.name}
        tag= {userData.tag}
        location= {userData.location}
        image= {userData.avatar}
        stats= {userData.stats}
      />
    </div>

    <div>
    <FriendList friends={Friends} />
    </div>

    <div>
      <TransactionHistory items={TransactionHistoryData}/>
    </div>

    </>
    
  )
}

export default App;