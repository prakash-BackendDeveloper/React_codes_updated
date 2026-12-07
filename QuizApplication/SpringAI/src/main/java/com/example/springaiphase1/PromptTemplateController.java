package com.example.springaiphase1;

import org.apache.logging.log4j.util.Cast;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.ai.chat.prompt.PromptTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class PromptTemplateController {

    private ChatClient chatClient;

    public PromptTemplateController(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    @GetMapping("api/recommend")
    public String getRecommendation(@RequestParam String type, @RequestParam String year, @RequestParam String lang){

        String prompt = String.format("Recommend a %s movie release around %s till now in %s language.", type, year, lang);

        String response = chatClient
                .prompt(prompt)
                .call()
                .content();

        return response;
    }

    @GetMapping("/api/recommend1")
    public String getRecommendation1(@RequestParam String type, @RequestParam String year, @RequestParam String lang){

      String template = """
        I want to watch a {type} movie tonight with good rating, comma, looking for movies around this year {year}, the language I am looking for {lang}, suggest one movie and tell me the cast and length of the movie. Response format should be:  
        1) "Movie Name" 
        2) "Cast" 
        3) "Length of the movie in minutes".
        """;

        PromptTemplate promptTemplate = PromptTemplate.builder()
                .template(template)
                .variables(Map.of("type", type, "year", year, "lang", lang))
                .build();

        Prompt prompt = promptTemplate.create();

        String response = chatClient
                .prompt(prompt)
                .call()
                .content();

        return response;
    }

    @GetMapping("/api/recommend2")
    public String getRecommendation2(@RequestParam String type, @RequestParam String year, @RequestParam String lang){

        String template = """
        I want to watch a {type} movie tonight with good rating, comma, looking for movies around this year {year}, the language I am looking for {lang}, suggest one movie and tell me the cast and length of the movie. Response format should be:  
        1) "Movie Name" 
        2) "Cast" 
        3) "Length of the movie in minutes".
        """;



        String response = chatClient
                .prompt()
                .system(s -> s.text("You are a movie recommendation assistant."))
                .user(u -> u.text(template)
                        .params(Map.of("type", type, "year", year, "lang", lang)))
                .call()
                .content();

        return response;
    }
}
