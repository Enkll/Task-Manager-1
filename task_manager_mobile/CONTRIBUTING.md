# Contributing Guidelines

Thanks for your interest in contributing to our React Native task manager!

## How to Contribute

### Reporting Issues
- Use GitHub Issues for bug reports
- Provide device/OS info (iPhone 12 iOS 16, Samsung Galaxy Android 12, etc.)
- Include steps to reproduce and expected behavior
- Attach screenshots if UI-related

### Feature Requests
- Open Issues with detailed use case
- Explain why this feature would be beneficial
- Suggest implementation approach if possible

### Code Contributions

1. **Fork** the repository
2. **Create a branch**: `git checkout -b feature/your-feature`
3. **Make changes**:
   - Follow React/React Native best practices
   - Use functional components and hooks
   - Keep components focused and reusable
   - Add comments for complex logic

4. **Test**:
   ```bash
   npm install
   npm start
   # Test on both iOS and Android in Expo Go
   ```

5. **Commit** with clear messages: `git commit -m "feat: add X functionality"`
6. **Push**: `git push origin feature/your-feature`
7. **Create Pull Request** with detailed description

## Code Style

- Use 2 spaces for indentation (React standard)
- Use camelCase for variables and functions
- Use PascalCase for components
- Destructure props and objects
- Add JSDoc comments for public functions
- Avoid console.log in production code

## Component Structure

```javascript
// Header comment with description
function ComponentName({ prop1, prop2 }) {
  // State and refs
  const [state, setState] = useState(null);

  // Side effects
  useEffect(() => {
    // logic
  }, [dependencies]);

  // Handlers
  const handleAction = () => {
    // handler logic
  };

  // Render
  return (
    <View style={styles.container}>
      {/* JSX */}
    </View>
  );
}

export default ComponentName;
```

## Testing Checklist

- [ ] App starts without errors
- [ ] Can add tasks with different deadlines
- [ ] Urgent tasks highlight in red
- [ ] Tasks sort correctly
- [ ] Can mark tasks complete/incomplete
- [ ] Can delete tasks
- [ ] Stats update correctly
- [ ] Works offline
- [ ] Tested on iPhone (iOS)
- [ ] Tested on Android device

## License

Contributions are licensed under MIT License.

---

Have questions? Open an Issue or reach out!
