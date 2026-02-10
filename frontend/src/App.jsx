import { useEffect, useState } from "react";
import {
  Container,
  Title,
  Card,
  Text,
  Table,
  Grid,
  Badge,
} from "@mantine/core";
import axios from "axios";

export default function App() {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    // MOCK DATA (replace with backend later)
    const mock = [];
    for (let i = 1; i <= 40; i++) {
      const crisis = Math.floor(Math.random() * 10) + 1;
      const sustain = Math.floor(Math.random() * 10) + 1;
      const motivate = Math.floor(Math.random() * 10) + 1;
      const total = crisis + sustain + motivate;

      mock.push({
        id: i,
        name: "Candidate " + i,
        experience: Math.floor(Math.random() * 15) + 1,
        skills: "Lean, Safety, Management",
        crisis,
        sustain,
        motivate,
        total,
      });
    }

    mock.sort((a, b) => b.total - a.total);
    setCandidates(mock);
  }, []);

  const top10 = candidates.slice(0, 10);

  return (
    <Container size="lg" py="xl">
      <Title mb="lg">Recycling Manager Leaderboard</Title>

      {/* Leaderboard */}
      <Table striped>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>Total Score</th>
          </tr>
        </thead>
        <tbody>
          {top10.map((c, index) => (
            <tr key={c.id}>
              <td>{index + 1}</td>
              <td>{c.name}</td>
              <td>{c.total}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Title mt="xl" mb="md">Candidate Profiles</Title>

      <Grid>
        {candidates.map((c) => (
          <Grid.Col span={4} key={c.id}>
            <Card shadow="md" padding="lg" radius="md" withBorder>
              <Text fw={700}>{c.name}</Text>
              <Text size="sm">Experience: {c.experience} yrs</Text>
              <Text size="sm" mb="sm">
                Skills: {c.skills}
              </Text>

              <Badge color="red">Crisis: {c.crisis}</Badge>
              <Badge color="green" ml={5}>
                Sustainability: {c.sustain}
              </Badge>
              <Badge color="blue" ml={5}>
                Motivation: {c.motivate}
              </Badge>

              <Text mt="sm" fw={700}>
                Total: {c.total}
              </Text>
            </Card>
          </Grid.Col>
        ))}
      </Grid>
    </Container>
  );
}
