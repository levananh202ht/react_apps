
import './index.css';
import Counter_App from './components/counter_app/Counter_App';
import Todo_List_App from './components/todo_list_app/Todo_List_App';
import Profile_Card from './components/profile_card/Profile_Card';
import Product_List from './components/product_list/Product_List';
import Comment_System from './components/comment_system/Comment_System';
import Weather_App from './components/weather_app/Weather_App';

function App() {
  return (
    <div className='p-4 mt-10 '>
      {/* <h1 className='text-6xl font-medium justify-center'>React Apps</h1> */}

      <div><Counter_App /></div>

      {/* <Todo_List_App /> */}

      {/* <Profile_Card /> */}

      {/* <Product_List /> */}

      {/* <Comment_System /> */}

      {/* <Weather_App /> */}
    </div>
  );
}

export default App;
