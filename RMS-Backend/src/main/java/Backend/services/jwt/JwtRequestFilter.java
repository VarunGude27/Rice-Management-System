package Backend.services.jwt;

import Backend.services.util.JwtUtil;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class JwtRequestFilter extends OncePerRequestFilter {

    @Autowired
    private UserDetailsServiceImpl userDetailsService;

    @Autowired
    private JwtUtil jwtUtil;

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        // ================= REQUEST INFO =================

        String path = request.getServletPath();

        System.out.println("\n================ JWT FILTER ================");
        System.out.println("Request Path: " + path);

        // ================= SKIP PUBLIC APIS =================

        if (
                path.equals("/authenticate")
                        || path.equals("/customer/sign-up")
                        || path.equals("/owner/sign-up")
        ) {

            System.out.println("Public API - JWT validation skipped");

            filterChain.doFilter(request, response);
            return;
        }

        // ================= AUTH HEADER =================

        String authHeader = request.getHeader("Authorization");

        System.out.println("Authorization Header: " + authHeader);

        String token = null;
        String username = null;

        // ================= EXTRACT TOKEN =================

        if (authHeader != null && authHeader.startsWith("Bearer ")) {

            token = authHeader.substring(7);

            System.out.println("JWT Token Found");
            System.out.println("Token: " + token);

            try {

                username = jwtUtil.extractUsername(token);

                System.out.println("Username From Token: " + username);

            } catch (Exception e) {

                System.out.println("Error Extracting Username");
                e.printStackTrace();
            }

        } else {

            System.out.println("No Bearer Token Found");
        }

        // ================= AUTHENTICATE USER =================

        if (
                username != null
                        && SecurityContextHolder
                        .getContext()
                        .getAuthentication() == null
        ) {

            System.out.println("Loading User Details...");

            UserDetails userDetails =
                    userDetailsService.loadUserByUsername(username);

            System.out.println("User Loaded: "
                    + userDetails.getUsername());

            // ================= VALIDATE TOKEN =================

            if (jwtUtil.validateToken(token, userDetails)) {

                System.out.println("Token Validation Success");

                UsernamePasswordAuthenticationToken authToken =
                        new UsernamePasswordAuthenticationToken(
                                userDetails,
                                null,
                                userDetails.getAuthorities()
                        );

                authToken.setDetails(
                        new WebAuthenticationDetailsSource()
                                .buildDetails(request)
                );

                SecurityContextHolder
                        .getContext()
                        .setAuthentication(authToken);

                System.out.println("User Authenticated Successfully");
                System.out.println("Authenticated User: "
                        + userDetails.getUsername());

            } else {

                System.out.println("Token Validation Failed");
            }
        }

        // ================= CURRENT SECURITY CONTEXT =================

        if (SecurityContextHolder
                .getContext()
                .getAuthentication() != null) {

            System.out.println(
                    "Current Principal: "
                            + SecurityContextHolder
                            .getContext()
                            .getAuthentication()
                            .getName()
            );
        }

        System.out.println("============================================\n");

        filterChain.doFilter(request, response);
    }
}