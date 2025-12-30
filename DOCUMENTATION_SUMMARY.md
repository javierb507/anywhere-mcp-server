# Documentation Summary

Complete documentation index for the AlienVault MCP Server project.

---

## 📄 Core Documents

### 1. [README.md](README.md)
**Primary project documentation**
- Project overview and features
- Installation instructions
- Configuration guide
- Available tools and capabilities
- Query documentation
- Changelog
- Author and license information

**Read this first** for general understanding of the project.

---

### 2. [DISCLAIMER.md](DISCLAIMER.md) ⚠️
**CRITICAL - Read before using**
- Legal disclaimer and limitation of liability
- User responsibilities
- Security and compliance requirements
- No official affiliation statement
- Terms of use

**⚠️ MANDATORY**: Read and accept terms before using this software.

---

### 3. [QUICK_START.md](QUICK_START.md) 🚀
**Get running in 5 minutes**
- Fast installation guide
- Quick configuration
- Connection testing
- Common platform integrations
- Usage examples
- Troubleshooting

**Best for**: Users who want to get started immediately.

---

### 4. [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md) 🔌
**Complete integration documentation**
- Claude Desktop configuration
- Claude Code (CLI) setup
- Cline (VS Code Extension)
- Cursor IDE integration
- Zed Editor setup
- ChatGPT Custom GPT guide
- Generic MCP client configuration
- Platform-specific troubleshooting

**Best for**: Detailed platform-specific integration instructions.

---

## 📚 Technical Documentation

### 5. [CLAUDE.md](CLAUDE.md)
**Instructions for AI assistants**
- Project architecture
- Development commands
- Code structure
- API integration details
- Development workflow
- Testing procedures

**Best for**: Claude Code users and AI assistants working with the codebase.

---

### 6. Query Language Guides

Located in `QueryLanguage/` directory:

#### [advanced-sql-security-guide.md](QueryLanguage/advanced-sql-security-guide.md)
- 15+ security analysis SQL queries
- Threat hunting examples
- Compliance queries
- Performance optimization tips

#### [ppl-security-workflows.md](QueryLanguage/ppl-security-workflows.md)
- 12+ PPL pipeline examples
- Behavioral analytics workflows
- Statistical analysis queries
- Log correlation patterns

#### [basicsql.md](QueryLanguage/basicsql.md)
- Basic SQL query syntax
- Field reference
- Common filters

#### [complexsql.md](QueryLanguage/complexsql.md)
- Advanced SQL techniques
- Joins and aggregations
- Complex filtering

#### [pplbasic.md](QueryLanguage/pplbasic.md)
- PPL basics
- Pipeline commands
- Common patterns

#### [pplsyntax.md](QueryLanguage/pplsyntax.md)
- Complete PPL syntax reference
- Functions and operators
- Advanced patterns

---

## 📁 Example Files

### 7. Configuration Examples

Located in `examples/` directory:

- **[claude_desktop_config.json](examples/claude_desktop_config.json)** - Full Claude Desktop configuration
- **[claude_desktop_config_usm_only.json](examples/claude_desktop_config_usm_only.json)** - USM Anywhere only
- **[claude_desktop_config_otx_only.json](examples/claude_desktop_config_otx_only.json)** - OTX API only
- **[README.md](examples/README.md)** - Examples documentation

### 8. Investigation Workflows

- **[investigations-demo.md](examples/investigations-demo.md)** - Investigation feature demonstrations
- **[sans-investigation-workflow.md](examples/sans-investigation-workflow.md)** - SANS methodology implementation

---

## 🔧 Configuration Files

### 9. [env.example](env.example)
**Environment variable template**
- Required credentials format
- Optional configurations
- Comments and explanations

**Action**: Copy to `.env` and add your credentials.

---

### 10. [package.json](package.json)
**Project metadata**
- Dependencies
- Scripts
- Author information
- Repository links
- License

---

### 11. [tsconfig.json](tsconfig.json)
**TypeScript configuration**
- Compiler options
- Module resolution
- Type checking settings

---

## 🎯 Quick Navigation Guide

### I want to...

#### **Get Started Quickly**
→ [QUICK_START.md](QUICK_START.md)

#### **Understand Legal Terms**
→ [DISCLAIMER.md](DISCLAIMER.md)

#### **Integrate with Claude Desktop**
→ [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md#claude-desktop)

#### **Integrate with VS Code / Cline**
→ [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md#cline)

#### **Learn About Security Queries**
→ [advanced-sql-security-guide.md](QueryLanguage/advanced-sql-security-guide.md)

#### **Create Investigations**
→ [investigations-demo.md](examples/investigations-demo.md)

#### **Understand the Code**
→ [CLAUDE.md](CLAUDE.md)

#### **Troubleshoot Issues**
→ [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md#troubleshooting)

#### **Contribute to Project**
→ [README.md](README.md#contributing)

#### **Report a Bug**
→ https://github.com/javierb507/anywhere-mcp-server/issues

---

## 📋 Document Checklist

Before using this software, ensure you've read:

- [ ] **DISCLAIMER.md** - Legal terms and liability limitations
- [ ] **README.md** - Project overview and capabilities
- [ ] **QUICK_START.md** or **INTEGRATION_GUIDE.md** - Setup instructions

---

## 🔄 Document Version

All documentation is synchronized with:
- **Software Version**: 3.0.0
- **Last Updated**: December 30, 2025
- **Maintainer**: Javier Ballesteros (javier.ballesteros@gmail.com)

---

## 📞 Support Resources

- **GitHub Issues**: https://github.com/javierb507/anywhere-mcp-server/issues
- **Email**: javier.ballesteros@gmail.com
- **Repository**: https://github.com/javierb507/anywhere-mcp-server

---

## 📜 License

All documentation is licensed under **GNU General Public License v3.0** - see [LICENSE](LICENSE) file.

---

## ⚠️ Important Reminders

1. **NOT OFFICIAL**: This is NOT an LevelBlue or AlienVault product
2. **Read Disclaimer**: See [DISCLAIMER.md](DISCLAIMER.md) before using
3. **Security**: Never commit credentials to version control
4. **Testing**: Always test in non-production environments first
5. **Updates**: Check repository for latest documentation

---

**Author**: Javier Ballesteros

**Email**: javier.ballesteros@gmail.com

**GitHub**: [@javierb507](https://github.com/javierb507)

**Created**: December 2025
