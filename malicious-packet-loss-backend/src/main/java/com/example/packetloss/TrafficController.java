
package com.example.packetloss;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class TrafficController {

 @GetMapping("/stats")
 public Map<String, Object> stats() {
  Map<String, Object> map = new HashMap<>();
  map.put("sent", 12450);
  map.put("received", 9870);
  map.put("loss", 20.7);
  map.put("status", "MALICIOUS");
  return map;
 }

 @GetMapping("/alerts")
 public List<String> alerts() {
  return List.of(
   "Grayhole Attack Detected",
   "Packet Loss exceeded 40%"
  );
 }
}
