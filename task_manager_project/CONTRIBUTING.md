# Contributing Guidelines

Thanks for your interest in contributing! This project is open source and welcomes contributions.

## How to Contribute

### Reporting Bugs
- Use GitHub Issues to report bugs
- Include clear description, steps to reproduce, and expected behavior
- Provide OS version and compilation environment details

### Suggesting Features
- Open an Issue with the `enhancement` label
- Describe use case and expected benefits
- Include examples or mock-ups if helpful

### Code Contributions

1. **Fork** the repository
2. **Create a branch**: `git checkout -b feature/your-feature`
3. **Make changes** following the code style
4. **Test thoroughly**: ensure compilation with `clang++ -std=c++17`
5. **Commit** with clear messages
6. **Push** to your fork
7. **Open a Pull Request** with description

## Code Style

- Use 4 spaces for indentation
- Follow C++17 standard conventions
- Use meaningful variable names
- Add comments for complex logic
- Keep functions small and focused

## Building Locally

```bash
clang++ -std=c++17 main.cpp TaskManager.cpp Task.cpp -o tutor_tasks
./tutor_tasks
```

## Testing

- Test all CRUD operations (Add, Show, Complete, Delete)
- Test deadline calculations
- Test reminder notifications
- Test file I/O operations

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Questions? Open an Issue or contact the maintainer.
