package Backend.controllers;

import Backend.dtos.RiceDto;
import Backend.services.Rice.RiceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/owner")
public class RiceController {

    @Autowired
    private RiceService riceService;

    // ================= ADD RICE =================

    @PostMapping("/add-rice")
    public ResponseEntity<?> addRice(
            @RequestBody RiceDto riceDto) {

        RiceDto createdRice =
                riceService.addRice(riceDto);

        return new ResponseEntity<>(
                createdRice,
                HttpStatus.OK
        );
    }
}