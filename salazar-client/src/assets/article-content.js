import venom1 from './venom 1.jpg';
import venom2 from './venom 2.jpg';
import venom3 from './venom 3.jpg';
import venom4 from './venom 4.jpg';
import venom5 from './venom 5.jpg';

const articles = [
  {
    id: 1,
    name: "react-props-and-styling",
    title: "Understanding React Props and Styling",
    category: "React",
    status: "published",
    author: "Alex Morgan",
    createdAt: "2025-11-12T09:30:00Z",
    image: venom1,
    content: [
      "Props allow data to flow from parent to child components. They keep your UI flexible and reusable.",
      "A component receives props as a single object parameter: function Button(props) { return <button>{props.label}</button>; }",
      "You can style components using className, inline styles, or external CSS.",
      "Example: const style = { color: 'blue' }; <div style={style}>Styled text</div>"
    ]
  },
  {
    id: 2,
    name: "react-functional-components",
    title: "React Functional Components",
    category: "React",
    status: "draft",
    author: "Jordan Hart",
    createdAt: "2025-12-05T14:20:00Z",
    image: venom2,
    content: [
      "Functional components are the simplest way to define a component in React.",
      "They are JavaScript functions that return JSX and can use hooks for state and effects.",
      "Example: function Welcome() { return <h1>Hello, world!</h1>; }",
      "Hooks like useState and useEffect make functional components powerful and expressive."
    ]
  },
  {
    id: 3,
    name: "react-component-lifecycle",
    title: "React Component Lifecycle",
    category: "React",
    status: "published",
    author: "Sierra Lopez",
    createdAt: "2025-10-22T08:15:00Z",
    image: venom3,
    content: [
      "React components go through mounting, updating, and unmounting phases.",
      "In functional components, useEffect lets you run code when the component mounts or updates.",
      "Example: useEffect(() => { console.log('Mounted'); return () => console.log('Cleanup'); }, []);",
      "Cleanup functions help release resources when a component is removed."
    ]
  },
  {
    id: 4,
    name: "react-routing-basics",
    title: "React Router Basics",
    category: "Routing",
    status: "published",
    author: "Alex Morgan",
    createdAt: "2025-09-01T16:45:00Z",
    image: venom4,
    content: [
      "React Router allows client-side navigation without reloading the page.",
      "Define routes using the Route component and render them with Routes.",
      "Example: <Routes> <Route path='/' element={<Home />} /> <Route path='/about' element={<About />} /> </Routes>",
      "Use Link to navigate: <Link to='/about'>About</Link>."
    ]
  },
  {
    id: 5,
    name: "react-state-management",
    title: "Managing State in React",
    category: "State",
    status: "archived",
    author: "Jordan Hart",
    createdAt: "2025-08-18T11:10:00Z",
    image: venom5,
    content: [
      "State stores values that change over time and cause the UI to re-render.",
      "useState is the most common hook for adding state to functional components.",
      "Example: const [count, setCount] = useState(0);",
      "Updating state with setCount automatically refreshes the component UI."
    ]
  }
];

export default articles;