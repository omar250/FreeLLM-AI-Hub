package com.omar250.freellmhub

import org.junit.Assert.assertEquals
import org.junit.Test

class ApiUrlTest {
    @Test
    fun appendsVersionAndChatPathToHost() {
        assertEquals(
            "https://api.example.com/v1/chat/completions",
            resolveChatCompletionsUrl("https://api.example.com")
        )
    }

    @Test
    fun appendsChatPathToVersionedBase() {
        assertEquals(
            "http://localhost:3001/v1/chat/completions",
            resolveChatCompletionsUrl("http://localhost:3001/v1/")
        )
    }

    @Test
    fun preservesCompleteChatCompletionsPath() {
        assertEquals(
            "https://api.example.com/custom/chat/completions",
            resolveChatCompletionsUrl("https://api.example.com/custom/chat/completions")
        )
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsBlankEndpoint() {
        resolveChatCompletionsUrl("  ")
    }
}
