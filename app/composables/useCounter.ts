export default () => {
  const counter = useState('counter', () => 0);
  return counter;
};
