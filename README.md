# <img src="brand/logo.svg" width="44" height="44" alt="" align="top"> You Build It Feedback

<p>
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="brand/banner.png">
    <img src="brand/banner.webp" width="800" alt="Say what to build next. Share feedback from a challenge page, report a bug or pitch an idea with the issue templates.">
  </picture>
</p>

[![GitHub Issues inbox](https://img.shields.io/badge/GitHub%20Issues-inbox-A5D6B9?style=flat-square&labelColor=26754E&logo=github&logoColor=A5D6B9)](https://github.com/youbuildit/youbuildit-feedback/issues)
[![Markdown issue templates](https://img.shields.io/badge/Markdown-issue%20templates-A5D6B9?style=flat-square&labelColor=26754E&logo=markdown&logoColor=A5D6B9)](.github/ISSUE_TEMPLATE)
[![Flox dev env](https://img.shields.io/badge/Flox-dev%20env-A5D6B9?style=flat-square&labelColor=26754E)](https://flox.dev)
[![PolyForm Shield license](https://img.shields.io/badge/PolyForm%20Shield-license-A5D6B9?style=flat-square&labelColor=26754E)](LICENSE)

Report a bug, share feedback on a challenge or ask for the next one on [You Build It](https://youbuildit.vercel.app).

Welcome to the You Build It community feedback repository! 🚀

This repository is the central hub for:
- 💬 **Challenge Feedback**: Share your thoughts on coding challenges
- 🐛 **Bug Reports**: Report issues you encounter
- 💡 **Feature Requests**: Suggest new challenges or improvements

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

[You Build It](https://youbuildit.vercel.app) helps developers become better software engineers through coding challenges that build real applications. Instead of abstract algorithmic problems, our challenges focus on practical skills you'll use in your development career.

## Links

- 🌐 [You Build It Website](https://youbuildit.vercel.app)
- 📚 [Browse Challenges](https://youbuildit.vercel.app/challenges)
- 🐛 [Report Bug](https://github.com/youbuildit/youbuildit-feedback/issues/new?template=bug-report.md)
- 💡 [Request Feature](https://github.com/youbuildit/youbuildit-feedback/issues/new?template=feature-request.md)

## 📄 License

This project is licensed under the [PolyForm Shield License 1.0.0](https://polyformproject.org/licenses/shield/1.0.0) — see [LICENSE](LICENSE) for details.

---

Happy coding! 🎉
