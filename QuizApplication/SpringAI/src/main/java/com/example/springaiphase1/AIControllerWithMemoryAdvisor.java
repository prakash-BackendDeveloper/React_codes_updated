package com.example.springaiphase1;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.client.advisor.MessageChatMemoryAdvisor;
import org.springframework.ai.chat.memory.ChatMemory;
import org.springframework.ai.chat.memory.MessageWindowChatMemory;
import org.springframework.ai.chat.model.ChatResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AIControllerWithMemoryAdvisor {

    //Creates a memory where Spring AI can remember the previous messages.
    private ChatMemory chatMemory = MessageWindowChatMemory.builder().build();
    private ChatClient chatClient;

    public AIControllerWithMemoryAdvisor(ChatClient.Builder builder) {
        //Connects that memory box to ChatClient
        this.chatClient = builder.defaultAdvisors(MessageChatMemoryAdvisor.builder(chatMemory).build()).build();
    }

    @GetMapping("/chatClientApiUsingMemory")
    public String getResponse(
            @RequestParam String conversationId,
            @RequestParam String prompt) {

        return chatClient
                .prompt(prompt)
                .advisors(advisor -> advisor.param(
                        ChatMemory.CONVERSATION_ID,
                        conversationId
                ))
                .call()
                .content();
    }
}
