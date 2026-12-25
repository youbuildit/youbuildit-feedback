# You Build It - Community Feedback

Welcome to the You Build It community feedback repository! 🚀

This repository is the central hub for:
- 💬 **Challenge Feedback**: Share your thoughts on coding challenges
- 🐛 **Bug Reports**: Report issues you encounter
- 💡 **Feature Requests**: Suggest new challenges or improvements
- 🤝 **Discussions**: Connect with other learners

## How to Contribute

### 🎯 Share Challenge Feedback
Found a challenge particularly helpful or challenging? We'd love to hear about it!
- Use the [Challenge Feedback template](https://github.com/youbuildit/youbuildit-feedback/issues/new?template=challenge-feedback.md)
- Be specific about what worked well and what could be improved

### 🐛 Report Bugs
Encountered an issue with a challenge or the platform?
- Use the [Bug Report template](https://github.com/youbuildit/youbuildit-feedback/issues/new?template=bug-report.md)
- Include as much detail as possible to help us reproduce and fix the issue

### 💡 Request Features
Have an idea for a new challenge or platform feature?
- Use the [Feature Request template](https://github.com/youbuildit/youbuildit-feedback/issues/new?template=feature-request.md)
- Explain why the feature would be valuable for the learning community

## Guidelines

- **Be Constructive**: Provide actionable feedback that helps improve the learning experience
- **Be Specific**: Include details like challenge name, difficulty level, and specific issues
- **Be Respectful**: Remember that there are real people behind the challenges
- **Search First**: Check if your feedback or issue has already been reported

## Testing

The checks run locally, not in a hosted workflow. Bellows is the local check runner the maintainers use. The checks confirm that every issue template has a name and description, that every template link in the README opens one, and that the change has no whitespace errors. The tools are pinned by the Flox environment in `.flox`. To run the checks you need both Bellows and [Flox](https://flox.dev) installed.

To run them on your current commit, from the repository root:

```sh
bellows verify --repository youbuildit/youbuildit-feedback --base origin/main --head HEAD --mode head --profile local
```

## About You Build It

[You Build It](https://youbuildit.dev) helps developers become better software engineers through coding challenges that build real applications. Instead of abstract algorithmic problems, our challenges focus on practical skills you'll use in your development career.

## Links

- 🌐 [You Build It Website](https://youbuildit.dev)
- 📚 [Browse Challenges](https://youbuildit.dev/challenges)
- 🐛 [Report Bug](https://github.com/youbuildit/youbuildit-feedback/issues/new?template=bug-report.md)
- 💡 [Request Feature](https://github.com/youbuildit/youbuildit-feedback/issues/new?template=feature-request.md)

## 📄 License

This project is licensed under the [PolyForm Shield License 1.0.0](https://polyformproject.org/licenses/shield/1.0.0/) — see [LICENSE](LICENSE) for details.

---

Happy coding! 🎉
