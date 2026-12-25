package com.pranav.portfolio;

import com.fasterxml.jackson.databind.JsonNode;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestClient;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "${app.origin}")
public class ApiController {

    private final MessageRepository messageRepository;
    private final VisitRepository visitRepository;

    @Value("${github.user}")
    private String githubUser;

    @Value("${github.token}")
    private String githubToken;

    public ApiController(MessageRepository messageRepository, VisitRepository visitRepository) {
        this.messageRepository = messageRepository;
        this.visitRepository = visitRepository;
    }

    @PostMapping("/contact")
    public Map<String, String> contact(
            @RequestParam String name,
            @RequestParam String email,
            @RequestParam String message) {
        if (name.isBlank() || !email.contains("@") || message.isBlank() || message.length() > 2000) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        }

        Message newMessage = new Message();
        newMessage.setName(name);
        newMessage.setEmail(email);
        newMessage.setMessage(message);
        messageRepository.save(newMessage);

        Map<String, String> response = new HashMap<>();
        response.put("status", "saved");
        return response;
    }

    @GetMapping("/visits")
    public Map<String, Long> visit() {
        visitRepository.save(new Visit());
        Map<String, Long> response = new HashMap<>();
        response.put("count", visitRepository.count());
        return response;
    }

    @GetMapping("/contributions")
    public Map<String, Object> contributions() {
        String query = "query($u:String!){user(login:$u){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionLevel}}}}}}";

        Map<String, Object> variables = new HashMap<>();
        variables.put("u", githubUser);

        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("query", query);
        requestBody.put("variables", variables);

        JsonNode json = RestClient.create()
                .post()
                .uri("https://api.github.com/graphql")
                .header("Authorization", "Bearer " + githubToken)
                .body(requestBody)
                .retrieve()
                .body(JsonNode.class);

        JsonNode calendar = json.at("/data/user/contributionsCollection/contributionCalendar");
        List<String> levels = List.of("NONE", "FIRST_QUARTILE", "SECOND_QUARTILE", "THIRD_QUARTILE", "FOURTH_QUARTILE");
        List<Map<String, Object>> days = new ArrayList<>();

        for (JsonNode week : calendar.path("weeks")) {
            for (JsonNode day : week.path("contributionDays")) {
                Map<String, Object> dayInfo = new HashMap<>();
                dayInfo.put("date", day.path("date").asText());
                dayInfo.put("level", levels.indexOf(day.path("contributionLevel").asText()));
                days.add(dayInfo);
            }
        }

        Map<String, Integer> total = new HashMap<>();
        total.put("lastYear", calendar.path("totalContributions").asInt());

        Map<String, Object> response = new HashMap<>();
        response.put("total", total);
        response.put("contributions", days);
        return response;
    }
}
