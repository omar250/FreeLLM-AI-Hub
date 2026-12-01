package com.omar250.freellmhub

import android.os.Bundle
import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import android.util.Base64
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import java.security.KeyStore
import javax.crypto.Cipher
import javax.crypto.KeyGenerator
import javax.crypto.SecretKey
import javax.crypto.spec.GCMParameterSpec

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { FreeLlmHubApp() }
    }
}

private data class ChatLine(val role: String, val text: String)

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun FreeLlmHubApp() {
    val context = androidx.compose.ui.platform.LocalContext.current
    val prefs = remember { context.getSharedPreferences("hub_settings", 0) }
    var page by remember { mutableStateOf("home") }
    var endpoint by remember { mutableStateOf(prefs.getString("endpoint", "http://localhost:3001/v1") ?: "") }
    var model by remember { mutableStateOf(prefs.getString("model", "auto") ?: "") }
    var apiKey by remember { mutableStateOf(KeyVault.read(prefs)) }
    var memory by remember { mutableStateOf(prefs.getString("memory", "") ?: "") }

    MaterialTheme(colorScheme = darkColorScheme()) {
        Scaffold(
            topBar = {
                TopAppBar(
                    title = { Text("FreeLLM AI Hub · 1.0.0") },
                    navigationIcon = {
                        if (page != "home") {
                            TextButton(onClick = { page = "home" }) { Text("رجوع") }
                        }
                    }
                )
            }
        ) { padding ->
            Column(
                modifier = Modifier.fillMaxSize().padding(padding).verticalScroll(rememberScrollState()).padding(16.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                when (page) {
                    "home" -> HomeScreen(onOpen = { page = it })
                    "settings" -> SettingsScreen(
                        endpoint = endpoint, onEndpoint = { endpoint = it },
                        model = model, onModel = { model = it },
                        apiKey = apiKey, onApiKey = { apiKey = it },
                        onSave = {
                            prefs.edit().putString("endpoint", endpoint.trim())
                                .putString("model", model.trim()).apply()
                            KeyVault.write(prefs, apiKey)
                        }
                    )
                    "chat" -> ChatScreen("المساعد الذكي", "أجب بوضوح وباللغة التي يطلبها المستخدم.", endpoint, model, apiKey)
                    "coding" -> ChatScreen(
                        "مختبر البرمجة",
                        "أنت مهندس برمجيات خبير. حلل المتطلبات، اكتب كوداً كاملاً قابلاً للاختبار، اذكر الملفات والاختبارات، ولا تدّع تنفيذ أو اختبار شيء لم تنفذه.",
                        endpoint, model, apiKey
                    )
                    "agents" -> ChatScreen(
                        "نظام الوكلاء",
                        "قسّم المهمة إلى مراحل: محلل، مخطط، منفذ، مراجع، ومختبر. اعرض خطة موحدة واذكر بوضوح ما يحتاج أدوات تنفيذ خارجية.",
                        endpoint, model, apiKey
                    )
                    "internet" -> CapabilityScreen(
                        "AI Internet Lab",
                        "مختبر البحث واختبار الويب",
                        listOf(
                            "البحث وتحليل صفحات الويب يحتاج موفر بحث أو متصفحاً متصلاً.",
                            "اختبار المواقع مسموح فقط للمواقع التي تملكها أو لديك إذن صريح لاختبارها.",
                            "لا يعرض التطبيق نجاح فحص أو تنفيذ أوامر قبل وجود مشغّل فعلي وسجل نتائج."
                        )
                    )
                    "video" -> CapabilityScreen(
                        "Animation Studio",
                        "استوديو الصور والفيديو",
                        listOf(
                            "واجهة موحدة لتوليد الصور والفيديو والصوت.",
                            "يجب ربط مزود توليد فعلي؛ لا توجد خدمة فيديو مجانية غير محدودة مضمونة.",
                            "ستظهر حالة المزود والحصة والأخطاء بوضوح بعد إضافة موصل التوليد."
                        )
                    )
                    "memory" -> MemoryScreen(memory, onMemory = { memory = it }, onSave = {
                        prefs.edit().putString("memory", memory).apply()
                    })
                    "tools" -> CapabilityScreen(
                        "الأدوات والوسائط",
                        "مركز الأدوات",
                        listOf(
                            "تحليل الملفات والمستندات.",
                            "الصوت والصور والتعرف الضوئي على النصوص.",
                            "الأتمتة والمهام المجدولة والإشعارات.",
                            "تحتاج كل قدرة إلى موصل واختبار مستقل قبل إعلان جاهزيتها."
                        )
                    )
                    else -> HomeScreen(onOpen = { page = it })
                }
            }
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun HomeScreen(onOpen: (String) -> Unit) {
    Text("منصة ذكاء اصطناعي موحدة", style = MaterialTheme.typography.headlineSmall)
    Text("نسخة واحدة تجمع الوحدات الأساسية، مع توضيح ما يحتاج إلى مزود خارجي.")
    val cards = listOf(
        Triple("المساعد الذكي", "محادثة مع نماذج متوافقة مع OpenAI API", "chat"),
        Triple("مختبر البرمجة", "إنشاء الشيفرة وتحليلها ومراجعتها", "coding"),
        Triple("AI Internet Lab", "بحث الويب واختبار المواقع المصرح بها", "internet"),
        Triple("نظام الوكلاء", "تخطيط المهام وتقسيمها ومراجعتها", "agents"),
        Triple("Animation Studio", "توليد الصور والفيديو والصوت عبر موصلات", "video"),
        Triple("الذاكرة", "ملاحظات محلية محفوظة على الجهاز", "memory"),
        Triple("الأدوات والوسائط", "ملفات وصور وصوت وأتمتة", "tools"),
        Triple("الإعدادات", "إعداد بوابة API ومفتاحك", "settings")
    )
    cards.forEach { (title, subtitle, key) ->
        Card(onClick = { onOpen(key) }, modifier = Modifier.fillMaxWidth()) {
            Column(Modifier.padding(16.dp)) {
                Text(title, style = MaterialTheme.typography.titleMedium)
                Text(subtitle, style = MaterialTheme.typography.bodyMedium)
            }
        }
    }
}

@Composable
private fun SettingsScreen(
    endpoint: String, onEndpoint: (String) -> Unit,
    model: String, onModel: (String) -> Unit,
    apiKey: String, onApiKey: (String) -> Unit,
    onSave: () -> Unit
) {
    Text("إعدادات مزود الذكاء الاصطناعي", style = MaterialTheme.typography.headlineSmall)
    OutlinedTextField(endpoint, onEndpoint, label = { Text("عنوان API الأساسي") }, modifier = Modifier.fillMaxWidth(), singleLine = true)
    OutlinedTextField(model, onModel, label = { Text("اسم النموذج") }, modifier = Modifier.fillMaxWidth(), singleLine = true)
    OutlinedTextField(
        apiKey, onApiKey, label = { Text("مفتاح API") },
        modifier = Modifier.fillMaxWidth(), singleLine = true,
        visualTransformation = PasswordVisualTransformation(),
        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password)
    )
    Button(onClick = onSave, modifier = Modifier.fillMaxWidth()) { Text("حفظ الإعدادات بأمان") }
    Text("المفتاح يُشفّر محلياً باستخدام Android Keystore. لا تضعه في GitHub أو داخل الشيفرة.")
    Text("أدخل عنوان بوابة متوافقاً مع OpenAI مثل FreeLLMAPI، واسم نموذج متاحاً لديك.")
}

@Composable
private fun ChatScreen(title: String, systemPrompt: String, endpoint: String, model: String, apiKey: String) {
    val lines = remember { mutableStateListOf<ChatLine>() }
    var input by remember { mutableStateOf("") }
    var busy by remember { mutableStateOf(false) }
    var error by remember { mutableStateOf("") }
    val scope = rememberCoroutineScope()

    Text(title, style = MaterialTheme.typography.headlineSmall)
    if (model.isBlank() || apiKey.isBlank()) {
        Text("أكمل إعداد عنوان API واسم النموذج والمفتاح من صفحة الإعدادات أولاً.")
    }
    lines.forEach { line ->
        Card(Modifier.fillMaxWidth()) {
            Column(Modifier.padding(12.dp)) {
                Text(if (line.role == "user") "أنت" else "المساعد", style = MaterialTheme.typography.labelMedium)
                Text(line.text)
            }
        }
    }
    if (busy) CircularProgressIndicator()
    if (error.isNotBlank()) Text(error, color = MaterialTheme.colorScheme.error)
    OutlinedTextField(
        value = input, onValueChange = { input = it },
        label = { Text("اكتب رسالتك") }, modifier = Modifier.fillMaxWidth(),
        minLines = 2
    )
    Button(
        enabled = !busy && input.isNotBlank() && model.isNotBlank() && apiKey.isNotBlank() && endpoint.isNotBlank(),
        onClick = {
            val question = input.trim()
            input = ""
            lines.add(ChatLine("user", question))
            error = ""
            busy = true
            scope.launch {
                try {
                    val answer = requestChat(endpoint, model, apiKey, systemPrompt, lines.toList())
                    lines.add(ChatLine("assistant", answer))
                } catch (e: Exception) {
                    error = e.message ?: "تعذر الاتصال بمزود الخدمة."
                } finally {
                    busy = false
                }
            }
        },
        modifier = Modifier.fillMaxWidth()
    ) { Text("إرسال") }
}

@Composable
private fun CapabilityScreen(title: String, subtitle: String, points: List<String>) {
    Text(title, style = MaterialTheme.typography.headlineSmall)
    Text(subtitle, style = MaterialTheme.typography.titleMedium)
    points.forEach { point ->
        Card(Modifier.fillMaxWidth()) {
            Text(point, modifier = Modifier.padding(16.dp))
        }
    }
    Text("الحالة: واجهة الوحدة موجودة؛ التنفيذ الفعلي يتطلب الموصل المناسب وسيُضاف بعد التحقق منه.")
}

@Composable
private fun MemoryScreen(memory: String, onMemory: (String) -> Unit, onSave: () -> Unit) {
    Text("الذاكرة المحلية", style = MaterialTheme.typography.headlineSmall)
    OutlinedTextField(
        value = memory, onValueChange = onMemory,
        label = { Text("ملاحظات تريد حفظها على هذا الجهاز") },
        modifier = Modifier.fillMaxWidth(), minLines = 5
    )
    Button(onClick = onSave, modifier = Modifier.fillMaxWidth()) { Text("حفظ") }
}

private suspend fun requestChat(
    endpoint: String, model: String, apiKey: String,
    systemPrompt: String, history: List<ChatLine>
): String = withContext(Dispatchers.IO) {
    val base = endpoint.trim().trimEnd('/')
    val apiUrl = when {
        base.endsWith("/chat/completions") -> base
        base.endsWith("/v1") -> "$base/chat/completions"
        else -> "$base/v1/chat/completions"
    }
    val messages = JSONArray().put(JSONObject().put("role", "system").put("content", systemPrompt))
    history.forEach { messages.put(JSONObject().put("role", it.role).put("content", it.text)) }
    val body = JSONObject().put("model", model).put("messages", messages).put("stream", false)
    val connection = (URL(apiUrl).openConnection() as HttpURLConnection).apply {
        requestMethod = "POST"
        connectTimeout = 20_000
        readTimeout = 90_000
        doOutput = true
        setRequestProperty("Content-Type", "application/json")
        setRequestProperty("Authorization", "Bearer $apiKey")
    }
    try {
        connection.outputStream.use { it.write(body.toString().toByteArray(Charsets.UTF_8)) }
        val status = connection.responseCode
        val stream = if (status in 200..299) connection.inputStream else connection.errorStream
        val response = stream.bufferedReader().use { it.readText() }
        if (status !in 200..299) {
            val detail = runCatching { JSONObject(response).optJSONObject("error")?.optString("message") }.getOrNull()
            throw IllegalStateException(detail?.takeIf { it.isNotBlank() } ?: "API returned HTTP $status")
        }
        val root = JSONObject(response)
        root.getJSONArray("choices").getJSONObject(0).getJSONObject("message").optString("content")
            .ifBlank { "أعاد المزود استجابة فارغة." }
    } finally {
        connection.disconnect()
    }
}

private object KeyVault {
    private const val ALIAS = "freellm_hub_api_key"

    private fun secretKey(): SecretKey {
        val store = KeyStore.getInstance("AndroidKeyStore").apply { load(null) }
        val existing = store.getKey(ALIAS, null) as? SecretKey
        if (existing != null) return existing
        val generator = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore")
        generator.init(
            KeyGenParameterSpec.Builder(
                ALIAS,
                KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT
            ).setBlockModes(KeyProperties.BLOCK_MODE_GCM)
                .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
                .setRandomizedEncryptionRequired(true)
                .build()
        )
        return generator.generateKey()
    }

    fun write(prefs: android.content.SharedPreferences, value: String) {
        if (value.isBlank()) {
            prefs.edit().remove("key_iv").remove("key_cipher").apply()
            return
        }
        val cipher = Cipher.getInstance("AES/GCM/NoPadding")
        cipher.init(Cipher.ENCRYPT_MODE, secretKey())
        val encrypted = cipher.doFinal(value.toByteArray(Charsets.UTF_8))
        prefs.edit()
            .putString("key_iv", Base64.encodeToString(cipher.iv, Base64.NO_WRAP))
            .putString("key_cipher", Base64.encodeToString(encrypted, Base64.NO_WRAP))
            .apply()
    }

    fun read(prefs: android.content.SharedPreferences): String {
        return try {
            val iv = Base64.decode(prefs.getString("key_iv", null), Base64.NO_WRAP)
            val encrypted = Base64.decode(prefs.getString("key_cipher", null), Base64.NO_WRAP)
            val cipher = Cipher.getInstance("AES/GCM/NoPadding")
            cipher.init(Cipher.DECRYPT_MODE, secretKey(), GCMParameterSpec(128, iv))
            String(cipher.doFinal(encrypted), Charsets.UTF_8)
        } catch (_: Exception) {
            ""
        }
    }
}


internal fun resolveChatCompletionsUrl(endpoint: String): String {
    val base = endpoint.trim().trimEnd('/')
    require(base.isNotBlank()) { "API endpoint is required" }
    return when {
        base.endsWith("/chat/completions") -> base
        base.endsWith("/v1") -> "$base/chat/completions"
        else -> "$base/v1/chat/completions"
    }
}
