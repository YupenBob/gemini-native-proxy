# Gemini Native Proxy

Google 原生格式 Gemini API 代理，直接透传不对请求做任何转换。

## 使用

```
POST /?key=YOUR_API_KEY&model=gemini-2.0-flash
Content-Type: application/json

{
  "contents": [{"role": "user", "parts": [{"text": "hello"}]}],
  "generationConfig": {"temperature": 0.9}
}
```

## 环境变量
`GEMINI_API_KEY` - 默认 API Key
